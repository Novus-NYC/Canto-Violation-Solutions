import Image from "next/image";
import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui";

/**
 * Interior page header. Deliberately quieter than the home hero — the
 * signature belongs to one screen only, and repeating it would spend the
 * page's boldness twice.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  meta,
  photo = "avenue",
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  meta?: ReactNode;
  photo?: "avenue" | "midtown" | "brooklyn-bridge" | "lower-manhattan";
}) {
  return (
    <section className="interior relative isolate overflow-hidden bg-ink text-paper">
      <Image src={`/media/${photo}.webp`} alt="" fill sizes="(max-width: 1023px) 100vw, 60vw" className="object-cover" />
      <Container size="wide">
        <div className="py-16 sm:py-20 lg:py-24">
          <Eyebrow tone="light" className="animate-rise">
            {eyebrow}
          </Eyebrow>
          <h1
            className="mt-6 max-w-[18ch] text-[clamp(2.5rem,5vw,4.5rem)] hero-title"
            style={{ animationDelay: "70ms" }}
          >
            {title}
          </h1>
          {lede ? (
            <p
              className="mt-7 max-w-[52ch] text-lg leading-relaxed text-dim animate-rise"
              style={{ animationDelay: "140ms" }}
            >
              {lede}
            </p>
          ) : null}
          {meta ? (
            <div
              className="mt-9 animate-rise"
              style={{ animationDelay: "210ms" }}
            >
              {meta}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
