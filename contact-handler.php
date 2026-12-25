<?php
header('Content-Type: application/json; charset=utf-8');

// Recipients: comma-separated STELLAR_CONTACT_TO if set, otherwise both default inboxes.
function contactRecipients(): array {
    $configured = trim((string)(getenv('STELLAR_CONTACT_TO') ?: ''));
    $raw = $configured !== '' ? $configured : 'connect@stellaragents.in,murphy@stellaragents.in';
    $recipients = [];
    foreach (explode(',', $raw) as $address) {
        $address = trim(str_replace(["\r", "\n"], '', $address));
        if ($address !== '' && filter_var($address, FILTER_VALIDATE_EMAIL) && !in_array($address, $recipients, true)) {
            $recipients[] = $address;
        }
    }
    return $recipients;
}

function cleanField($value, int $max = 200): string {
    $value = is_scalar($value) ? (string)$value : '';
    $value = trim(str_replace(["\r", "\n"], ' ', $value));
    return function_exists('mb_substr') ? mb_substr($value, 0, $max) : substr($value, 0, $max);
}

function sendContactEmail(array $data): array {
    $recipients = contactRecipients();
    if (empty($recipients)) {
        return ['ok' => false, 'provider' => 'none'];
    }
    $from = getenv('STELLAR_CONTACT_FROM') ?: 'no-reply@stellaragents.in';
    $replyTo = trim(str_replace(["\r", "\n"], '', (string)($data['email'] ?? ''))) ?: $from;
    $source = cleanField($data['source'] ?? '');
    $course = cleanField($data['course'] ?? '');
    $isAcademy = stripos($source, 'academy') !== false;
    $subject = $isAcademy ? 'New Stellar Academy enquiry' : 'New contact enquiry from Stellar AI Agents';
    if ($course !== '') {
        $subject .= ' - ' . $course;
    }

    $lines = [];
    $lines[] = 'Name: ' . ($data['name'] ?? '');
    $lines[] = 'Email: ' . ($data['email'] ?? '');
    $lines[] = 'Company: ' . ($data['company'] ?? '');
    $lines[] = 'Phone: ' . ($data['phone'] ?? '');
    $lines[] = 'Interest: ' . ($data['interest'] ?? '');
    if ($course !== '') {
        $lines[] = 'Course: ' . $course;
    }
    $lines[] = 'Source: ' . ($data['source'] ?? '');
    $lines[] = 'Submitted At: ' . ($data['submittedAt'] ?? '');
    $lines[] = '';
    $lines[] = 'Message:';
    $lines[] = (string)($data['message'] ?? '');
    $message = implode(PHP_EOL, $lines);

    if (file_exists(__DIR__ . '/vendor/autoload.php')) {
        require_once __DIR__ . '/vendor/autoload.php';
        if (class_exists('PHPMailer\\PHPMailer\\PHPMailer')) {
            $mail = new PHPMailer\PHPMailer\PHPMailer(true);
            $mail->isSMTP();
            $mail->Host = getenv('SMTP_HOST') ?: 'smtp.hostinger.com';
            $mail->Port = (int)(getenv('SMTP_PORT') ?: 465);
            $mail->SMTPSecure = getenv('SMTP_SECURE') ?: 'ssl';
            $mail->SMTPAuth = true;
            $mail->Username = getenv('SMTP_USERNAME') ?: '';
            $mail->Password = getenv('SMTP_PASSWORD') ?: '';
            $mail->setFrom($from, 'Stellar AI Agents');
            foreach ($recipients as $address) {
                $mail->addAddress($address);
            }
            $mail->addReplyTo($replyTo, $data['name'] ?? '');
            $mail->Subject = $subject;
            $mail->Body = $message;
            $mail->AltBody = $message;
            $mail->send();
            return ['ok' => true, 'provider' => 'phpmailer'];
        }
    }

    $headers = [];
    $headers[] = 'From: ' . $from;
    $headers[] = 'Reply-To: ' . $replyTo;
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';

    $sent = mail(implode(', ', $recipients), $subject, $message, implode("\r\n", $headers));
    return ['ok' => $sent, 'provider' => 'mail'];
}

$rawBody = file_get_contents('php://input');
$data = [];

if ($rawBody !== '') {
    $decoded = json_decode($rawBody, true);
    if (is_array($decoded)) {
        $data = $decoded;
    } else {
        parse_str($rawBody, $data);
    }
}

if (empty($data)) {
    $data = $_POST;
}

// Simple honeypot: bots that fill the hidden "website" field get a silent success.
if (!empty(trim((string)($data['website'] ?? '')))) {
    http_response_code(200);
    echo json_encode(['ok' => true, 'message' => 'Contact submission delivered successfully.']);
    exit;
}

foreach (['name', 'email', 'message'] as $required) {
    if (empty(trim((string)($data[$required] ?? '')))) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Name, email and message are required.']);
        exit;
    }
}

$result = sendContactEmail($data);

if (!empty($result['ok'])) {
    http_response_code(200);
    echo json_encode(['ok' => true, 'message' => 'Contact submission delivered successfully.']);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Unable to deliver the contact submission. Configure SMTP credentials on the server.']);
}
