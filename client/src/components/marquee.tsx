"use client";

export function Marquee() {
  const items = [
    "CLONE TOP PERFORMERS",
    "SCALE EXPERTISE",
    "AUTOMATE KNOWLEDGE",
    "BUILD AI EMPLOYEES",
    "DEPLOY IN MINUTES",
    "INFINITE WORKFORCE",
  ];
  return (
    <div className="overflow-hidden border-y border-[#222] bg-[#0D0D0D] py-4">
      <div className="animate-marquee flex whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-8 flex items-center gap-4">
            <span className="h-2 w-2 bg-lime" />
            <span className="font-[family-name:var(--font-heading)] text-sm font-semibold tracking-widest text-[#444] uppercase">
              {item}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
