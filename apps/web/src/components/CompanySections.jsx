import React from 'react';
import { ABOUT, TEAM, PRODUCTS } from '@/content/company';

const SectionHeading = ({ id, eyebrow, title }) => (
    <>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="section-title mt-3">{title}</h2>
    </>
);

export const AboutSection = () => (
    <section id="about" aria-labelledby="about-title" className="border-t border-white/10 bg-black py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
            <div>
                <SectionHeading id="about-title" eyebrow={ABOUT.eyebrow} title={ABOUT.title} />
                {ABOUT.paragraphs.map((p) => (
                    <p key={p} className="mt-6 text-base leading-relaxed text-[#a3a3a3]">{p}</p>
                ))}
            </div>
            <dl className="rounded-2xl border border-white/10 bg-[#050505] p-6 text-sm sm:p-8">
                {ABOUT.facts.map(([label, value]) => (
                    <div key={label} className="border-b border-white/10 py-3 first:pt-0 last:border-b-0 last:pb-0 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4">
                        <dt className="text-xs uppercase tracking-widest text-[#8a8a8a]">{label}</dt>
                        <dd className="mt-1 text-[#e5e5e5] sm:mt-0">
                            {label === 'Email' ? <a href={`mailto:${value}`} className="text-neutral-300 underline-offset-4 hover:text-white hover:underline">{value}</a> : value}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);

export const ProductsSection = () => {
    const item = PRODUCTS.item;
    return (
        <section id="products" aria-labelledby="products-title" className="border-t border-white/10 bg-[#050505] py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading id="products-title" eyebrow={PRODUCTS.eyebrow} title={PRODUCTS.title} />
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a3a3a3]">{PRODUCTS.intro}</p>
                <div className="mt-12 grid gap-8 rounded-2xl border border-white/10 bg-black p-6 sm:p-10 md:grid-cols-2">
                    <div>
                        <p className="inline-block rounded-full border border-white/15 px-3 py-1 font-mono text-xs uppercase tracking-widest text-[#d4d4d4]">{item.status}</p>
                        <h3 className="mt-4 font-display text-2xl font-bold text-[#e5e5e5]">{item.name}</h3>
                        <p className="mt-3 text-base leading-relaxed text-[#a3a3a3]">{item.description}</p>
                        {item.link && (
                            <a href={item.link.href} className="mt-5 inline-flex items-center text-sm text-neutral-200 underline underline-offset-4 hover:text-white">{item.link.label}</a>
                        )}
                    </div>
                    <div className="md:border-l md:border-white/10 md:pl-8">
                        <p className="font-mono text-xs uppercase tracking-widest text-[#8a8a8a]">What OneUp includes</p>
                        <ul className="mt-4 space-y-3 text-sm text-[#e5e5e5]">
                            {item.features.map((f) => (
                                <li key={f} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />{f}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const TeamSection = () => (
    <section id="team" aria-labelledby="team-title" className="border-t border-white/10 bg-black py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading id="team-title" eyebrow={TEAM.eyebrow} title={TEAM.title} />
            <ul className="mt-12 grid gap-6 md:grid-cols-2">
                {TEAM.members.map((m) => (
                    <li key={m.name} className="rounded-2xl border border-white/10 bg-[#050505] p-6 sm:p-8">
                        <h3 className="font-display text-xl font-bold text-[#e5e5e5]">{m.name}</h3>
                        <p className="mt-1 font-mono text-xs uppercase tracking-widest text-[#a3a3a3]">{m.role}</p>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);
