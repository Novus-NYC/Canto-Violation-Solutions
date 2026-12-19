import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ClosingCta } from "@/components/closing-cta";
import {
  ArrowRight,
  Container,
  Eyebrow,
  Section,
} from "@/components/ui";
import { categories, servicesByCategory } from "@/content/services";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Services",
  description:
    "DOB, HPD, ECB/OATH, DOT and FDNY violations, Stop Work Orders, Local Law 152 gas piping, OATH hearing representation, and certificate of correction filings for NYC property owners.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Start with the name on your notice."
        lede="Every NYC agency runs its own process, its own paperwork and its own clock. Find the one that issued yours and you’ll know what you’re dealing with."
      />
      <Container size="wide">
        <nav aria-label="Jump to topic" className="flex flex-wrap gap-3 border-b border-rule py-7">
          {categories.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-rule px-4 py-3 text-sm transition-colors hover:bg-ink hover:text-paper">
              {label} ↓
            </a>
          ))}
        </nav>
      </Container>

      {categories.map((category) => {
        const items = servicesByCategory(category.id);
        if (items.length === 0) return null;

        return (
          <Section
            key={category.id}
            id={category.id}
            tone="paper"
            className="border-b border-rule py-16 sm:py-20"
          >
            <Container size="wide">
              <Reveal>
                <div className="grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
                  <div className="lg:sticky lg:top-28 lg:self-start">
                    <Eyebrow>{category.label}</Eyebrow>
                    <p className="mt-5 text-[0.9375rem] leading-relaxed text-body">
                      {category.description}
                    </p>
                  </div>

                  <ul className="divide-y divide-rule rounded-2xl border border-rule bg-white">
                    {items.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="group flex flex-col gap-4 rounded-2xl px-5 py-7 transition-colors hover:bg-mist sm:flex-row sm:items-baseline sm:gap-8 sm:px-6"
                        >
                          <span className="field-label w-20 shrink-0 pt-1 text-muted transition-colors group-hover:text-accent">
                            {service.code}
                          </span>
                          <span className="flex-1">
                            <span className="block font-display text-[1.7rem] leading-snug text-ink">
                              {service.name}
                            </span>
                            <span className="mt-2.5 block max-w-xl text-[0.9375rem] leading-relaxed text-body">
                              {service.summary}
                            </span>
                          </span>
                          <ArrowRight className="mt-2 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-ink" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </Container>
          </Section>
        );
      })}

      <ClosingCta
        eyebrow="Not sure which one you have"
        title="Start with the City record."
        body="The public portals can help locate your property and the record behind a notice. Keep the number printed on it nearby."
      />
    </>
  );
}
