"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { GlobalCta } from "@/components/sections/global-cta";
import { siteConfig } from "@/data/site";
import { useLocale } from "@/components/providers/locale-provider";

export default function ContactPage() {
  const { locale, t } = useLocale();

  const content =
    locale === "id"
      ? {
          quickActions: {
            quickHelp: "Buka Quick Help",
            admissions: "Lihat Admissions",
            advisor: "Hubungi Advisor"
          }
        }
      : {
          quickActions: {
            quickHelp: "Open Quick Help",
            admissions: "View Admissions",
            advisor: "Contact Advisor"
          }
        };

  return (
    <>
      <PageHero title={t.contact.heroTitle} description={t.contact.heroDescription} />

      <section className="section-space bg-white">
        <div className="container-page grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="card p-8">
            <h2 className="text-2xl font-bold text-slate-950">{t.contact.infoTitle}</h2>

            <div className="mt-6 space-y-5 text-sm text-slate-600">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-brand-600" />
                <span>{siteConfig.address}</span>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-brand-600" />
                <span>{siteConfig.phone}</span>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-brand-600" />
                <span>{siteConfig.email}</span>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-slate-50 p-5">
              <h3 className="font-semibold text-slate-950">{t.contact.quickSupportTitle}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {t.contact.quickSupportText}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("open-quick-help"));
                  }}
                  className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  {content.quickActions.quickHelp}
                </button>

                <Link
                  href="/admissions"
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  {content.quickActions.admissions}
                </Link>

                <a
                  href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                    locale === "id" ? "Konsultasi Program" : "Program Consultation"
                  )}`}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  {content.quickActions.advisor}
                </a>
              </div>
            </div>
          </article>

          <article className="card p-8">
            <h2 className="text-2xl font-bold text-slate-950">{t.contact.formTitle}</h2>

            <form className="mt-6 grid gap-4 sm:grid-cols-2">
              <input
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                placeholder={t.contact.fullName}
              />
              <input
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                placeholder={t.contact.email}
              />
              <input
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                placeholder={t.contact.phone}
              />
              <input
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                placeholder={t.contact.subject}
              />
              <textarea
                className="min-h-40 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500 sm:col-span-2"
                placeholder={t.contact.message}
              />
              <button type="submit" className="btn-primary sm:col-span-2">
                {t.contact.send}
              </button>
            </form>
          </article>
        </div>
      </section>

      <GlobalCta
        primaryHref="/apply"
        secondaryHref="/programs"
        advisorHref="/contact"
        showQuickHelp
        variant="light"
      />
    </>
  );
}