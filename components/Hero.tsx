"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import HeroVisual from "./HeroVisual";
import Magnetic from "./ui/Magnetic";
import { whatsappUrl } from "@/lib/site";
import { useLanguage } from "./LanguageProvider";
import { trackWhatsApp } from "@/lib/analytics";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden pt-28 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(108,99,255,0.13),transparent_70%)]" />
      </div>

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-20">
        <div className="hero-rise lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted">
            <span className="h-px w-8 bg-accent" />
            {t("hero.eyebrow")}
          </div>

          <h1 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium leading-[1.12] tracking-[-0.025em]">
            <span className="block">{t("hero.title1")}</span>
            <span className="block">
              {t("hero.title2").trim()}{" "}
              <span className="font-serif italic text-accent">{t("hero.titleAccent")}</span>
            </span>
          </h1>

          <p className="mt-5 max-w-[460px] text-[15px] leading-relaxed text-muted">
            {t("hero.description")}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href="/portfolio" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-medium text-bg transition-colors hover:opacity-90">
                {t("hero.ctaWork")}
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp("hero_start_project")}
                className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-[14px] font-medium text-ink transition-colors hover:border-accent/60 hover:bg-accent/10"
              >
                {t("hero.ctaProject")}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </div>

          <div className="mt-8 flex items-center gap-2.5 text-[12px] text-muted">
            <span className="status-pulse relative inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 text-emerald-400" />
            {t("common.available")} — {new Date().getFullYear()}
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <HeroVisual />
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-5 pb-10 sm:px-8">
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-muted/70">
          <span className="h-px w-10 bg-ink/20" />
          {t("hero.scroll")}
        </div>
      </div>
    </section>
  );
}
