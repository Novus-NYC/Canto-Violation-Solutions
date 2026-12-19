import { Skyline } from "@/components/skyline";
import { ArrowUpRight, FileSearch, Files, ListChecks } from "lucide-react";
import Link from "next/link";
import { AgencyIndex } from "@/components/agency-index";
import { ArrowRight, Container, Eyebrow } from "@/components/ui";
import { NoticeAnatomy } from "@/components/notice-anatomy";
import { Reveal } from "@/components/reveal";
import { site } from "@/content/site";

const quickStarts = [
  { title: "Find your record", body: "Locate your property with official DOB tools.", href: "/lookup", icon: FileSearch },
  { title: "Read your notice", body: "Identify the agency, violation number, address and hearing date.", href: "#notice", icon: Files },
  { title: "Plan your response", body: "Understand the correction process before work begins.", href: "/process", icon: ListChecks },
];

export default function HomePage() {
  return (
    <>
      <Skyline />
      <nav aria-label="Getting started" className="border-b border-rule bg-paper py-9 lg:py-12">
        <Container size="wide" className="grid divide-y divide-rule md:grid-cols-3 md:divide-x md:divide-y-0">
          {quickStarts.map(({title, body, href, icon: Icon}) => (
            <Link key={href} href={href} className="group flex gap-4 py-6 first:pt-0 last:pb-0 md:flex-col md:px-6 md:py-0 md:first:pl-0 md:last:pr-0 lg:flex-row lg:px-9">
              <span className="grid size-13 shrink-0 place-items-center rounded-full bg-[#e3eadf] transition-colors group-hover:bg-ink group-hover:text-paper">
                <Icon size={25} strokeWidth={1.5} />
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-2xl xl:text-[1.65rem]">{title}</h2>
                  <ArrowUpRight size={19} className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
              </div>
            </Link>
          ))}
        </Container>
      </nav>
      <section id="notice" className="bg-mist py-16 sm:py-24">
        <Container size="wide">
          <Reveal>
            <div className="grid gap-8 border-b border-rule pb-8 lg:grid-cols-[1fr_25rem] lg:items-end">
              <div>
                <Eyebrow>Notice guide</Eyebrow>
                <h2 className="mt-4 text-[clamp(2rem,4.8vw,3.3rem)] text-ink">
                  How to read your notice
                </h2>
              </div>
              <p className="text-[0.9375rem] leading-relaxed text-body">
                Agency, violation number, property address and hearing date.
                That is enough to begin the right conversation.
              </p>
            </div>
          </Reveal>
          <div className="mt-10">
            <NoticeAnatomy />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container size="wide">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-rule pb-7 md:flex-row md:items-end md:justify-between">
              <div>
                <Eyebrow>Services</Eyebrow>
                <h2 className="mt-4 text-[clamp(2rem,4.8vw,3.3rem)] text-ink">
                  Find your agency or violation.
                </h2>
              </div>
              <Link href="/services" className="font-semibold text-accent underline underline-offset-4">
                View all services
              </Link>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-2"><AgencyIndex /></div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-ink py-16 text-white sm:py-20">
        <Container size="wide">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1fr_25rem] lg:items-end">
              <div>
                <Eyebrow tone="light">About Canto</Eyebrow>
                <h2 className="mt-4 text-[clamp(2rem,4.8vw,3.3rem)] text-white">
                  One NYC compliance specialist from review through closeout.
                </h2>
              </div>
              <div>
                <p className="text-[1.0625rem] leading-relaxed text-dim">
                  More than a decade across construction management, DOB filings,
                  permitting and violation resolution.
                </p>
                <Link href="/about" className="mt-5 inline-flex items-center gap-2 font-semibold text-white underline decoration-accent-300 decoration-2 underline-offset-4">
                  Meet {site.owner.split(" ")[0]} <ArrowRight />
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
