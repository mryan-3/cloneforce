"use client";

import { useState } from "react";
import { Dna } from "@phosphor-icons/react";
import { NavMobileMenu } from "./nav-mobile-menu";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#222] bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2">
          <div className="relative flex h-8 w-8 items-center justify-center bg-lime text-black">
            <Dna weight="bold" size={20} />
          </div>
          <span className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight text-white">
            CLONEFORCE
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {["How it Works", "Features", "Use Cases", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="font-[family-name:var(--font-body)] text-sm text-[#888] transition-colors hover:text-white"
            >
              {item}
            </a>
          ))}
          <a
            href="#cta"
            className="bg-lime px-5 py-2 font-[family-name:var(--font-heading)] text-sm font-semibold text-black transition-colors hover:bg-lime-dark"
          >
            Get Early Access
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span className={`h-0.5 w-6 bg-white transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-white transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      <NavMobileMenu open={open} setOpen={setOpen} />
    </nav>
  );
}
