"use client";

import { motion } from "framer-motion";

export function NavMobileMenu({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className="border-t border-[#222] bg-[#0A0A0A] md:hidden"
    >
      <div className="flex flex-col gap-4 px-6 py-6">
        {["How it Works", "Features", "Use Cases", "Pricing"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
            onClick={() => setOpen(false)}
            className="text-sm text-[#888] transition-colors hover:text-white"
          >
            {item}
          </a>
        ))}
        <a
          href="#cta"
          onClick={() => setOpen(false)}
          className="mt-2 bg-lime px-5 py-2 text-center text-sm font-semibold text-black"
        >
          Get Early Access
        </a>
      </div>
    </motion.div>
  );
}
