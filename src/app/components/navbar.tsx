"use client";

import { useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/f/f3/Open_book_01.svg"
            alt="Open book logo"
            className="h-9 w-9"
            loading="eager"
          />
          <span className="text-lg font-semibold tracking-tight">Obinna Writes</span>
        </div>

        <nav className="hidden items-center gap-6 text-sm font-medium uppercase tracking-wide text-slate-700 sm:flex">
          {navItems.map((item) => (
            <a key={item.href} className="transition hover:text-slate-950" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="inline-flex items-center justify-center rounded-full border border-slate-200 p-2 text-slate-700 transition hover:border-slate-300 hover:text-slate-950 sm:hidden"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="sr-only">Open menu</span>
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <>
                <path d="M3 6h18" />
                <path d="M3 12h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div
        className={`border-t border-slate-200/70 bg-white/95 px-6 py-4 sm:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="flex flex-col gap-3 text-sm font-medium uppercase tracking-wide text-slate-700">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="transition hover:text-slate-950"
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
