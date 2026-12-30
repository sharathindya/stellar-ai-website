// Single source of truth for the company, founder and product facts shown on the
// homepage. The React sections (src/components/CompanySections.jsx) and the static
// fallback written into the built index.html (tools/prerender-home.mjs) both read
// from here, so crawlers without JavaScript and visitors see the same content.

export const COMPANY = {
    brand: 'Stellar Agents',
    legalName: 'StellarOne Health Technologies Private Limited',
    cin: 'U62099TN2025PTC180074',
    incorporated: 'May 2025',
    location: 'Chennai, India',
    address: 'WeWork Olympia Cyberspace, No 21/22, Arulayiammanpet 2nd St, Alandur Rd, Guindy, Chennai, Tamil Nadu 600032, India',
    email: 'connect@stellaragents.in',
    url: 'https://stellaragents.in/',
};

export const ABOUT = {
    eyebrow: 'About us',
    title: 'About Stellar Agents',
    paragraphs: [
        'Stellar Agents is a brand of StellarOne Health Technologies Private Limited, a company incorporated in May 2025 and based in Chennai, India. We build AI products, including AI agents that handle repetitive work with a person reviewing the results.',
    ],
    facts: [
        ['Legal entity', 'StellarOne Health Technologies Private Limited'],
        ['CIN', 'U62099TN2025PTC180074'],
        ['Incorporated', 'May 2025'],
        ['Registered office', 'WeWork Olympia Cyberspace, No 21/22, Arulayiammanpet 2nd St, Alandur Rd, Guindy, Chennai, Tamil Nadu 600032, India'],
        ['Email', 'connect@stellaragents.in'],
    ],
};

export const TEAM = {
    eyebrow: 'Team',
    title: 'Founder',
    members: [
        {
            name: 'Pavithra Udayasuriyan',
            role: 'Co-Founder',
            bio: 'Pavithra Udayasuriyan is a co-founder of Stellar Agents, a brand of StellarOne Health Technologies Private Limited.',
        },
    ],
};

export const PRODUCTS = {
    eyebrow: 'Products',
    title: 'Our products',
    intro: 'What we are building, and where each product stands today.',
    items: [
        {
            name: 'OneUp',
            status: 'In pre-launch development',
            description: 'OneUp is an 8-dimension general wellness mobile app for adults. It helps people reflect on eight areas of everyday wellbeing through simple check-ins and self-assessments. OneUp is not a medical device.',
            link: { href: '/oneup/', label: 'OneUp legal and support' },
        },
        {
            name: 'AI agents for healthcare revenue cycle management',
            status: 'Early development (pre-MVP)',
            description: 'We are exploring AI agents that help medical billing teams with repetitive revenue cycle tasks, such as reviewing denied claims. This is an early-stage concept and is not a launched product.',
        },
    ],
};

export const SEO = {
    title: 'Stellar Agents | AI Products by StellarOne Health Technologies',
    description: 'Stellar Agents, a brand of StellarOne Health Technologies Private Limited in Chennai, builds AI products, including OneUp, an 8-dimension general wellness app in pre-launch development.',
    image: 'https://stellaragents.in/images/scenes/hero.webp',
};

export const organizationJsonLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.brand,
    legalName: COMPANY.legalName,
    url: COMPANY.url,
    email: COMPANY.email,
    foundingDate: '2025-05',
    identifier: {
        '@type': 'PropertyValue',
        propertyID: 'CIN',
        value: COMPANY.cin,
    },
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'WeWork Olympia Cyberspace, No 21/22, Arulayiammanpet 2nd St, Alandur Rd, Guindy',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600032',
        addressCountry: 'IN',
    },
    founder: {
        '@type': 'Person',
        name: TEAM.members[0].name,
        jobTitle: TEAM.members[0].role,
    },
});
