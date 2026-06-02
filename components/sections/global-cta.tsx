"use client";

import Link from "next/link";
import { useLocale } from "@/components/providers/locale-provider";

type GlobalCtaProps = {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  advisorHref?: string;
  showQuickHelp?: boolean;
  variant?: "gradient" | "light";
};

export function GlobalCta({
  title,
  description,
  primaryHref = "/apply",
  primaryLabel,
  secondaryHref = "/programs",
  secondaryLabel,
  advisorHref = "/contact",
  showQuickHelp = false,
  variant = "gradient"
}: GlobalCtaProps) {
  const { locale } = useLocale();

  const fallback =
    locale === "id"
      ? {
          title: "Siap Memulai Perjalananmu?",
          description:
            "Bergabunglah dengan ribuan mahasiswa dari seluruh dunia yang sedang membangun masa depan mereka bersama Global University.",
          primaryLabel: "Daftar Sekarang",
          secondaryLabel: "Lihat Program",
          advisorLabel: "Hubungi Advisor",
          quickHelpLabel: "Buka Quick Help"
        }
      : {
          title: "Ready to Start Your Journey?",
          description:
            "Join thousands of students worldwide who are transforming their careers with Global University.",
          primaryLabel: "Apply Now",
          secondaryLabel: "Explore Programs",
          advisorLabel: "Contact Advisor",
          quickHelpLabel: "Open Quick Help"
        };

  const finalTitle = title ?? fallback.title;
  const finalDescription = description ?? fallback.description;
  const finalPrimaryLabel = primaryLabel ?? fallback.primaryLabel;
  const finalSecondaryLabel = secondaryLabel ?? fallback.secondaryLabel;

  const wrapperClass =
    variant === "gradient"
      ? "rounded-3xl bg-brand-gradient px-6 py-12 text-center text-white shadow-soft sm:px-10"
      : "rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center text-slate-950 shadow-soft sm:px-10";

  const secondaryClass =
    variant === "gradient"
      ? "rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
      : "rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50";

  const helperClass =
    variant === "gradient"
      ? "rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10"
      : "rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50";

  return (
    <section className="section-space">
      <div className="container-page">
        <div className={wrapperClass}>
          <h2 className="text-3xl font-bold sm:text-4xl">{finalTitle}</h2>

          <p
            className={
              variant === "gradient"
                ? "mx-auto mt-4 max-w-2xl text-base leading-7 text-white/85"
                : "mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600"
            }
          >
            {finalDescription}
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={primaryHref}
              className={
                variant === "gradient"
                  ? "rounded-xl bg-white px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                  : "rounded-xl bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
              }
            >
              {finalPrimaryLabel}
            </Link>

            <Link
              href={secondaryHref}
              className={`${secondaryClass} text-center`}
            >
              {finalSecondaryLabel}
            </Link>
          </div>

          <div className="mt-4 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link href={advisorHref} className={`${helperClass} text-center`}>
              {fallback.advisorLabel}
            </Link>

            {showQuickHelp && (
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("open-quick-help"));
                }}
                className={`${helperClass} text-center`}
              >
                {fallback.quickHelpLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}