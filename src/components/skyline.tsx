"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, MapPin, Search } from "lucide-react";
import { Container } from "./ui";
import { SkyLight } from "./sky-light";
import { site } from "@/content/site";

const scenes = [
  ["midtown", "Midtown Manhattan"],
  ["brooklyn-bridge", "Brooklyn Bridge"],
  ["lower-manhattan", "Lower Manhattan"],
];

export function Skyline() {
  const [scene, setScene] = useState(0);
  return (
    <section className="skyline relative isolate overflow-hidden text-paper">
      {scenes.map(([file], i) => (
        <Image
          key={file}
          src={`/media/${file}.webp`}
          alt=""
          fill
          sizes="100vw"
          preload={i === 0}
          className={`city-view object-cover ${scene === i ? "shown" : ""}`}
        />
      ))}
      <SkyLight scene={scene} />
      <Container size="wide" className="relative flex min-h-[clamp(540px,45vw,720px)] flex-col justify-center py-20 max-lg:pb-32">
        <p className="field-label flex items-center gap-4 text-paper">
          <span className="h-px w-10 bg-[#dcc595]" /> Canto Violation Solutions · New York City
        </p>
        <h1 className="hero-title mt-7 max-w-[19ch] text-[clamp(2.5rem,4.85vw,5rem)]">
          NYC building violations.{" "}
          <br />
          <em>Clear answers. A practical path forward.</em>
        </h1>
        <p className="animate-rise mt-6 max-w-[48ch] text-base leading-relaxed text-paper/95 sm:text-lg">
          {site.owner} helps property owners understand notices, organize the response, and move toward a clean record.
        </p>
        <div className="mt-9 flex flex-wrap gap-3 text-[15px] font-medium max-sm:flex-col max-sm:items-start">
          <Link href="/lookup" className="hero-action bg-paper text-ink hover:bg-white">
            <Search size={17} /> Look up a public record
          </Link>
          <Link href="/services" className="hero-action glass">See services <ArrowRight size={18} /></Link>
        </div>
        <div className="absolute right-5 bottom-8 flex items-center gap-2 sm:right-8">
          <span aria-live="polite" className="mr-3 flex items-center gap-2 text-sm text-white">
            <MapPin size={15} />{scenes[scene][1]}
          </span>
          {[-1, 1].map(direction => (
            <button key={direction} className="glass grid size-11 place-items-center rounded-full"
              aria-label={direction === 1 ? "Next city view" : "Previous city view"}
              onClick={() => setScene((scene + direction + scenes.length) % scenes.length)}>
              {direction === 1 ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
