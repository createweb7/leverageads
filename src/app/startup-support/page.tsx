import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTABand } from "@/components/sections/CTABand";
import { startupSupport as c } from "@/data/startupSupport";
import { whatsappHref } from "@/data/site";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: c.metaTitle,
  description: c.metaDescription,
  alternates: { canonical: "/startup-support" },
  openGraph: { title: c.metaTitle, description: c.metaDescription },
};

export default function StartupSupportPage() {
  return (
    <>
      <JsonLd data={faqSchema(c.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Startup Support", path: "/startup-support" },
        ])}
      />

      {/* Hero */}
      <section
        className="overflow-hidden border-b border-brand-line bg-brand-paper"
        style={{
          backgroundImage:
            "radial-gradient(1000px 500px at 90% -20%, rgba(237,50,55,.06), transparent 60%)",
        }}
      >
        <Container className="pt-8 pb-16 md:pt-10 md:pb-20">
          <Reveal>
            <Breadcrumbs items={[{ label: "Startup Support" }]} className="mb-6" />
          </Reveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
            <div className="max-w-2xl">
              <Reveal>
                <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-red">
                  {c.eyebrow}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="font-display text-3xl font-extrabold leading-tight text-balance text-brand-ink sm:text-4xl md:text-5xl">
                  {c.h1}
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-5 text-lg leading-relaxed text-brand-gray">{c.heroSubcopy}</p>
                <p className="mt-4 font-display text-base font-semibold text-brand-ink">
                  {c.heroTagline}
                </p>
              </Reveal>
              <Reveal delay={240} className="mt-8 flex flex-wrap gap-4">
                <Button
                  href={whatsappHref(
                    "Hi LeverageAds, I have a business idea and I'd like to discuss branding support for my startup.",
                  )}
                  size="lg"
                  variant="wa"
                >
                  <WhatsAppIcon size={18} />
                  Enquire on WhatsApp
                </Button>
                <Button href="/contact" size="lg" variant="ghost">
                  Discuss Your Startup Idea
                  <ArrowRight size={18} />
                </Button>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <div className="relative mx-auto aspect-4/5 w-[82%] max-w-90">
                <Image
                  src="/portfolio/logo-identity/01.webp"
                  alt="Brand identity and logo design work by Leverage"
                  fill
                  sizes="(min-width: 1024px) 40vw, 75vw"
                  className="rounded-3xl object-cover shadow-brand-lg"
                  priority
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Intro */}
      <section className="bg-white py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading title={c.introTitle} className="max-w-3xl" />
          </Reveal>
          <Reveal delay={100} className="mt-8 max-w-3xl space-y-5 text-[17px] leading-relaxed text-brand-gray">
            {c.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-brand-paper py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What We Do"
              title={c.servicesTitle}
              subtitle={c.servicesSubtitle}
              align="center"
              className="mx-auto"
            />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 90}>
                <div className="h-full rounded-2xl border border-brand-line bg-white p-7 transition-all duration-300 ease-brand hover:-translate-y-1.5 hover:shadow-brand-md">
                  <span className="font-display text-sm font-bold text-brand-red">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-brand-ink">{s.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {s.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-brand-gray">
                        <Check size={16} className="mt-0.5 shrink-0 text-brand-red" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Approach */}
      <section className="bg-brand-ink py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title={c.approachTitle}
              align="center"
              className="mx-auto [&_h2]:text-white"
            />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.approach.map((step, i) => (
              <Reveal key={step.title} delay={(i % 3) * 90}>
                <div className="h-full rounded-2xl border border-white/10 bg-brand-ink-2 p-7 transition-all duration-300 ease-brand hover:-translate-y-1.5 hover:bg-brand-ink-3">
                  <span className="mb-5 flex h-9 w-9 items-center justify-center rounded-full bg-brand-red text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Leverage */}
      <section className="bg-white py-20 md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeading eyebrow="Why Leverage" title={c.whyTitle} />
              <p className="mt-5 text-[17px] leading-relaxed text-brand-gray">{c.whyIntro}</p>
            </Reveal>
            <Reveal delay={120}>
              <ul className="space-y-4">
                {c.why.map((w) => (
                  <li
                    key={w}
                    className="flex gap-3 rounded-2xl border border-brand-line bg-brand-paper p-5 text-[15.5px] leading-snug text-brand-ink"
                  >
                    <Check size={18} className="mt-0.5 shrink-0 text-brand-red" />
                    {w}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Engagement */}
      <section className="bg-brand-paper py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Engagement Options"
              title={c.engagementTitle}
              align="center"
              className="mx-auto"
            />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {c.engagement.map((e, i) => (
              <Reveal key={e.title} delay={i * 90}>
                <div className="h-full rounded-2xl border border-brand-line bg-white p-8 transition-all duration-300 ease-brand hover:-translate-y-1.5 hover:shadow-brand-md">
                  <h3 className="font-display text-xl font-bold text-brand-ink">{e.title}</h3>
                  <p className="mt-3 leading-relaxed text-brand-gray">{e.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-10 max-w-2xl text-center text-brand-gray">
            <p>{c.engagementNote}</p>
          </Reveal>
        </Container>
      </section>

      <FAQAccordion faqs={c.faqs} title={c.faqTitle} subtitle={c.faqSubtitle} />

      <CTABand
        title={c.cta.title}
        subtitle={c.cta.subtitle}
        primaryLabel={c.cta.primaryLabel}
        secondaryLabel={c.cta.secondaryLabel}
      />
    </>
  );
}
