import {useState, type ReactNode} from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  FileSearch,
  Menu,
  MessagesSquare,
  ScanLine,
  ShieldCheck,
  X,
} from 'lucide-react';
import rcmEmblem from '../src/assets/images/rcm_metallic_emblem_1796687500381.jpg';
import cyberEmblem from '../src/assets/images/cyber_metallic_emblem_1796687500703.jpg';

const SCAN_MAIL =
  'mailto:connect@stellaragents.in?subject=Free%20denial%20%26%20AR%20leakage%20scan';

const NAV = [
  {href: '#pressure', label: 'The pressure'},
  {href: '#agents', label: 'Agents'},
  {href: '#scan', label: 'The scan'},
  {href: '#proof', label: 'Proof'},
] as const;

const PRESSURES = [
  {
    index: '01',
    title: 'Payer denials are written by software',
    body: 'Denials, pends, and record requests land faster than a 5–50 person floor can open the account.',
  },
  {
    index: '02',
    title: 'AR still waits on a person',
    body: 'Follow-up sits in worklists and inboxes. Aged accounts slip behind the one already on screen.',
  },
  {
    index: '03',
    title: 'Clients want an AI price',
    body: 'US groups are asking billing partners, including firms in India, to quote as if the agents are already on the job.',
  },
] as const;

const AGENTS = [
  {
    icon: FileSearch,
    title: 'Denial work',
    body: 'Sort denial reasons, draft the next appeal from your rules, and hand the exceptions to a person.',
  },
  {
    icon: MessagesSquare,
    title: 'AR follow-up',
    body: 'Work the aged-account queue: status, the next action, and what to ask the payer.',
  },
  {
    icon: ScanLine,
    title: 'Coding automation',
    body: 'Prepare codes and flag charge gaps before a claim goes out. A person still signs off.',
  },
  {
    icon: ShieldCheck,
    title: 'Cyber-hardened operations',
    body: 'Who can see what, a record of what an agent did, and no patient data in the scan.',
  },
] as const;

const STEPS = [
  {
    index: '01',
    title: 'Write to us',
    body: 'The button opens an email. Subject: Free denial & AR leakage scan.',
  },
  {
    index: '02',
    title: 'No patient data',
    body: 'Denial categories, AR aging, payer mix, and how the work is staffed. Not charts.',
  },
  {
    index: '03',
    title: 'Seven days',
    body: 'We look for denial and AR work that is repetitive, late, or stuck.',
  },
  {
    index: '04',
    title: 'A short readout',
    body: 'Where an agent can take a first shift, and what stays with your people.',
  },
] as const;

const PROOF = ['DPIIT recognised', 'Startup India', 'StartupTN'] as const;

function ScanCta({
  children,
  className,
  label,
  onClick,
}: {
  children: ReactNode;
  className: string;
  label?: string;
  onClick?: () => void;
}) {
  return (
    <a href={SCAN_MAIL} aria-label={label} className={className} onClick={onClick}>
      {children}
      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </a>
  );
}

const ctaClass =
  'items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300';

export default function RcmSite() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="relative min-h-screen text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#06090F]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white hover:text-emerald-300 transition-colors"
            onClick={closeMenu}
          >
            Stellar Agents
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300" aria-label="Page">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ScanCta className={`${ctaClass} hidden md:inline-flex whitespace-nowrap px-3.5 py-2 text-sm`}>
              Free 7-day scan
            </ScanCta>
            <button
              type="button"
              className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/15 bg-[#0D1520] p-2.5 text-slate-100 hover:border-emerald-400/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
              <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" aria-label="Page" className="md:hidden border-t border-white/10 px-4 py-3 sm:px-6">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block py-3 text-base text-slate-100 border-b border-white/10"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <ScanCta className={`${ctaClass} mt-4 inline-flex w-full`} onClick={closeMenu}>
              Free 7-day denial &amp; AR leakage scan
            </ScanCta>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="atmosphere border-b border-white/10">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs text-emerald-300">For billing firms in the AI era</p>
              <h1 className="text-[2rem] leading-[1.12] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                When the payer&apos;s AI denies the claim, your floor still has to answer.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Built by RCM insiders who now build AI agents. For US billing firms and Indian RCM teams competing with the payer&apos;s software.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <ScanCta
                  className={`${ctaClass} inline-flex w-full sm:w-auto`}
                  label="Email connect@stellaragents.in about the free 7-day denial and AR leakage scan"
                >
                  Start the free 7-day scan
                </ScanCta>
                <a
                  href="#scan"
                  className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#0D1520] px-4 py-3 text-sm font-medium text-slate-100 hover:border-emerald-400/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                >
                  See how the scan works
                </a>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-slate-400">
                No patient data. Email{' '}
                <a className="font-mono break-all text-cyan-300 hover:underline" href={SCAN_MAIL}>
                  connect@stellaragents.in
                </a>
                <span className="mt-1 block">Subject: Free denial &amp; AR leakage scan</span>
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-[#070B13]/88 p-4 shadow-2xl sm:p-5">
                <div className="grid grid-cols-2 gap-3">
                  <figure className="rounded-xl border border-emerald-500/25 bg-[#0A101B] p-3 text-center">
                    <img
                      src={rcmEmblem}
                      alt="Brushed-metal hexagonal emblem with a circuit tree"
                      className="mx-auto h-24 w-24 rounded-lg border border-white/10 object-cover sm:h-28 sm:w-28"
                    />
                    <figcaption className="mt-2 text-xs font-medium text-emerald-300">
                      Denials, AR, coding
                    </figcaption>
                  </figure>
                  <figure className="rounded-xl border border-cyan-500/25 bg-[#0A101B] p-3 text-center">
                    <img
                      src={cyberEmblem}
                      alt="Brushed-metal shield emblem with a lock"
                      className="mx-auto h-24 w-24 rounded-lg border border-white/10 object-cover sm:h-28 sm:w-28"
                    />
                    <figcaption className="mt-2 text-xs font-medium text-cyan-300">
                      Hardened operations
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="audience-heading" className="border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
            <h2 id="audience-heading" className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Who it&apos;s for
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-[#0D1520]/90 p-5 sm:p-6">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono text-emerald-300">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                United States
              </div>
              <h3 className="text-xl font-semibold text-white">Billing and RCM companies, 5–50 staff</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Owners and ops heads under pressure from AI-driven payer denials.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-[#0D1520]/90 p-5 sm:p-6">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono text-cyan-300">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                India
              </div>
              <h3 className="text-xl font-semibold text-white">RCM outsourcing firms</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Chennai, Coimbatore, Bengaluru, and Hyderabad. US clients are pushing for AI-led pricing.
              </p>
            </article>
            </div>
          </div>
        </section>

        <section id="pressure" className="scroll-mt-20 border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="font-mono text-xs text-emerald-300">01 — The pressure</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Payers brought software.
            </h2>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {PRESSURES.map((item) => (
                <article key={item.index} className="rounded-2xl border border-white/10 bg-[#0D1520]/90 p-5">
                  <div className="font-mono text-xs text-emerald-400">{item.index}</div>
                  <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="agents" className="scroll-mt-20 border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="font-mono text-xs text-emerald-300">02 — What the agents do</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              What the agents take on
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {AGENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="rounded-2xl border border-white/10 bg-[#070B13]/90 p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="scan" className="scroll-mt-20 border-b border-white/10 bg-[#070B13]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="font-mono text-xs text-cyan-300">03 — The offer</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              A free 7-day denial and AR leakage scan.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Seven days. No patient data. No production login.
            </p>

            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {STEPS.map((step) => (
                <li key={step.index} className="rounded-2xl border border-white/10 bg-[#0D1520]/90 p-5">
                  <div className="font-mono text-xs text-cyan-300">{step.index}</div>
                  <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <ScanCta className={`${ctaClass} inline-flex w-full sm:w-auto`}>
                Email us for the free scan
              </ScanCta>
              <p className="mt-3 text-sm text-slate-400">
                Subject line: Free denial &amp; AR leakage scan
              </p>
            </div>
          </div>
        </section>

        <section id="proof" className="scroll-mt-20 border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="font-mono text-xs text-emerald-300">04 — Proof</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Recognised
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {PROOF.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0D1520]/90 px-4 py-4"
                >
                  <BadgeCheck className="w-5 h-5 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span className="text-base font-semibold text-white">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-white/10" aria-label="Start the scan">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="rounded-2xl border border-emerald-500/30 bg-[#0D1520] p-6 sm:p-10">
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                If a US client just asked for your AI price, start with the scan.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                Seven days. No patient data.
              </p>
              <div className="mt-6">
                <ScanCta className={`${ctaClass} inline-flex w-full sm:w-auto`}>
                  Start the free 7-day scan
                </ScanCta>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#06090F]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6">
          <div className="font-display text-lg font-semibold text-white">Stellar Agents</div>
          <div className="space-y-1 text-sm text-slate-300">
            <p>StellarOne Health Technologies Private Limited</p>
            <p className="font-mono text-slate-400">CIN U62099TN2025PTC180074</p>
            <p>Chennai &amp; Bengaluru</p>
            <p>
              <a className="font-mono break-all text-cyan-300 hover:underline" href="mailto:connect@stellaragents.in">
                connect@stellaragents.in
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
