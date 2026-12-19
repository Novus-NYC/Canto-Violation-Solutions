"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "./logo";
import { Container } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Container size="wide" className="flex h-18 items-center justify-between gap-3 lg:h-22">
        <Link href="/" aria-label="Canto Violation Solutions — home" onClick={() => setOpen(false)}>
          <Logo alt="" className="w-28 min-[370px]:w-34 sm:w-44" />
        </Link>
        <button
          ref={toggle}
          className="order-last grid size-11 shrink-0 place-items-center lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="primary"
          aria-label="Primary"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[75dvh] flex-col overflow-auto bg-paper px-6 py-3 shadow-xl lg:static lg:flex lg:flex-row lg:gap-7 lg:overflow-visible lg:bg-transparent lg:p-0 lg:shadow-none xl:gap-10`}
        >
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="nav-item relative border-b border-rule py-4 text-[15px] font-medium lg:border-0 lg:py-2"
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/lookup" onClick={() => setOpen(false)} className="ml-auto flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-medium text-paper transition hover:bg-ink-700 sm:px-6 lg:ml-0">
          <Search size={16} />
          <span className="hidden sm:inline">Public records</span>
          <span className="sm:hidden">Records</span>
        </Link>
      </Container>
    </header>
  );
}
