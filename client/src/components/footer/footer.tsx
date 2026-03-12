"use client";

import { Dna } from "@phosphor-icons/react";
import { FooterColumn } from "./footer-column";

const COLUMNS = [
    {
        title: "Product",
        links: ["How it Works", "Features", "Pricing", "Integrations", "Changelog"],
    },
    {
        title: "Company",
        links: ["About", "Blog", "Careers", "Press", "Contact"],
    },
    {
        title: "Resources",
        links: ["Documentation", "API Reference", "Security", "Status", "Terms"],
    },
];

export function Footer() {
    return (
        <footer className="border-t border-[#222] bg-[#0A0A0A] py-16">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-12 md:grid-cols-4">
                    <div>
                        <a href="#" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center bg-lime text-black"><Dna weight="bold" size={20} /></div>
                            <span className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight text-white">CLONEFORCE</span>
                        </a>
                        <p className="mt-4 font-[family-name:var(--font-body)] text-sm text-[#666]">Clone your top performers.<br />Scale them infinitely.</p>
                    </div>

                    {COLUMNS.map((col) => (
                        <FooterColumn key={col.title} title={col.title} links={col.links} />
                    ))}
                </div>

                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#222] pt-8 sm:flex-row">
                    <span className="font-[family-name:var(--font-body)] text-xs text-[#555]">&copy; 2026 CLONEFORCE. All rights reserved.</span>
                    <div className="flex gap-6">
                        {["Privacy", "Terms", "Cookies"].map((link) => (
                            <a key={link} href="#" className="font-[family-name:var(--font-body)] text-xs text-[#555] transition-colors hover:text-white">{link}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
