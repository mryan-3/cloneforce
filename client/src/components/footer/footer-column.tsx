"use client";

export function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-widest text-[#555] uppercase">{title}</h4>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="font-[family-name:var(--font-body)] text-sm text-[#777] transition-colors hover:text-white">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
