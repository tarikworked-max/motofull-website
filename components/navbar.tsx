"use client";

import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useDemo } from "./demo-modal";
import { Logo } from "./ui";
import { ThemeToggle } from "./theme-toggle";
import { TRIAL_DAYS } from "@/lib/pricing";
import { company } from "@/lib/company";

const links = [
  { href: "#ozellikler", label: "Features" },
  { href: "#panel", label: "The panel" },
  { href: "#mobil", label: "Mobile app" },
  { href: "#surec", label: "How it works" },
  /* Guven bolumu menude: "gercek bir sirket miyiz" sorusu ziyaretcinin
     aklina fiyati gormeden once geliyor, cevabi da menuden ulasilabilir
     olmali. */
  { href: "#guven", label: "Who we are" },
  { href: "#fiyatlar", label: "Plans" },
  { href: "#sss", label: "FAQ" },
];

export function Navbar() {
  const { open } = useDemo();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => scrollY.on("change", (v) => setScrolled(v > 24)), [scrollY]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[80] transition-all duration-300 ${
        scrolled ? "glass-strong shadow-lg shadow-black/30" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8" aria-label="Main navigation">
        <a href="#" aria-label="MotoFull home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-mist transition hover:bg-white/5 hover:text-frost"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          {/* PANEL GİRİŞİ — hesabı olan doğrudan girsin.
              Önceden panele giden tek bağlantı altbilgideydi; dönen
              bir kullanıcı için giriş ekranı, demo başlatmaktan daha
              sık aranan şeydir. */}
          <a
            href={company.panelUrl}
            className="rounded-xl border border-white/12 px-4 py-2.5 text-sm font-semibold text-frost transition hover:border-accent/40 hover:text-accent-soft"
          >
            Panel login
          </a>
          <button
            onClick={open}
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-soft glow-orange"
          >
            {`Start ${TRIAL_DAYS}-day demo`}
          </button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
        <ThemeToggle />
        <button
          className="rounded-lg p-2 text-frost lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="glass-strong border-t border-white/10 lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="flex flex-col gap-1 p-5">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-4 py-3 font-medium text-frost transition hover:bg-white/5"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href={company.panelUrl}
                  onClick={() => setMobileOpen(false)}
                  className="block w-full rounded-xl border border-white/12 px-5 py-3.5 text-center font-semibold text-frost"
                >
                  Panel login
                </a>
              </li>
              <li>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    open();
                  }}
                  className="w-full rounded-xl bg-accent px-5 py-3.5 font-semibold text-white"
                >
                  {`Start ${TRIAL_DAYS}-day demo`}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
