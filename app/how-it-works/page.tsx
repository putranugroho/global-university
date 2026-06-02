"use client";

import { PageHero } from "@/components/sections/page-hero";
import { GlobalCta } from "@/components/sections/global-cta";
import { useLocale } from "@/components/providers/locale-provider";

export default function HowItWorksPage() {
  const { locale } = useLocale();

  const content =
    locale === "id"
      ? {
          heroTitle: "Cara Kerja",
          heroDescription:
            "Pelajari langkah-langkah sederhana dari eksplorasi program hingga mulai belajar.",
          steps: [
            {
              title: "Pilih Program",
              description:
                "Jelajahi program berdasarkan minat, tujuan karier, dan gaya belajar Anda."
            },
            {
              title: "Isi Aplikasi",
              description:
                "Lengkapi formulir pendaftaran dan siapkan dokumen penting."
            },
            {
              title: "Tunggu Review",
              description:
                "Tim admissions akan meninjau data Anda dan memberikan update lanjutan."
            },
            {
              title: "Mulai Belajar",
              description:
                "Setelah diterima, Anda bisa memulai perjalanan belajar Anda secara fleksibel."
            }
          ]
        }
      : {
          heroTitle: "How It Works",
          heroDescription:
            "See the simple journey from exploring programs to starting your studies.",
          steps: [
            {
              title: "Choose a Program",
              description:
                "Explore programs based on your interests, career goals, and preferred learning mode."
            },
            {
              title: "Complete the Application",
              description:
                "Fill in the application form and prepare your required documents."
            },
            {
              title: "Wait for Review",
              description:
                "Our admissions team reviews your submission and shares the next update."
            },
            {
              title: "Start Learning",
              description:
                "Once admitted, begin your learning journey with a flexible study experience."
            }
          ]
        };

  return (
    <>
      <PageHero title={content.heroTitle} description={content.heroDescription} />

      <section className="section-space bg-white">
        <div className="container-page grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {content.steps.map((step, index) => (
            <article key={step.title} className="card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                {index + 1}
              </div>
              <h2 className="mt-4 text-xl font-semibold text-slate-950">{step.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <GlobalCta
        primaryHref="/programs"
        secondaryHref="/apply"
        primaryLabel={locale === "id" ? "Lihat Program" : "Explore Programs"}
        secondaryLabel={locale === "id" ? "Daftar Sekarang" : "Apply Now"}
        advisorHref="/contact"
        showQuickHelp
        variant="light"
      />
    </>
  );
}