"use client";

import { PageHero } from "@/components/sections/page-hero";
import { GlobalCta } from "@/components/sections/global-cta";
import { useLocale } from "@/components/providers/locale-provider";

export default function StudentJourneyPage() {
  const { locale } = useLocale();

  const content =
    locale === "id"
      ? {
          heroTitle: "Perjalanan Mahasiswa",
          heroDescription:
            "Lihat bagaimana calon mahasiswa berkembang dari tahap eksplorasi hingga lulus.",
          stages: [
            {
              title: "Eksplorasi",
              description:
                "Mahasiswa mulai dengan mencari program yang sesuai dengan kebutuhan mereka."
            },
            {
              title: "Pendaftaran",
              description:
                "Mereka melengkapi aplikasi, menyiapkan dokumen, dan berinteraksi dengan admissions."
            },
            {
              title: "Belajar",
              description:
                "Mereka mulai mengikuti kelas, memanfaatkan support services, dan membangun kebiasaan belajar."
            },
            {
              title: "Lulus & Karier",
              description:
                "Setelah menyelesaikan program, mereka menggunakan ilmu dan sertifikasi untuk karier berikutnya."
            }
          ]
        }
      : {
          heroTitle: "Student Journey",
          heroDescription:
            "See how prospective students move from discovery to graduation.",
          stages: [
            {
              title: "Explore",
              description:
                "Students begin by identifying programs that match their goals and interests."
            },
            {
              title: "Apply",
              description:
                "They complete the application, prepare documents, and connect with admissions."
            },
            {
              title: "Learn",
              description:
                "They start studying, using support services and building a consistent learning routine."
            },
            {
              title: "Graduate & Grow",
              description:
                "After completing the program, they use their skills and credentials to move into the next stage of their career."
            }
          ]
        };

  return (
    <>
      <PageHero title={content.heroTitle} description={content.heroDescription} />

      <section className="section-space bg-white">
        <div className="container-page space-y-6">
          {content.stages.map((stage, index) => (
            <article key={stage.title} className="card p-6 sm:p-8">
              <div className="text-sm font-semibold text-brand-700">Stage {index + 1}</div>
              <h2 className="mt-2 text-2xl font-bold text-slate-950">{stage.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{stage.description}</p>
            </article>
          ))}
        </div>
      </section>

      <GlobalCta
        primaryHref="/how-it-works"
        secondaryHref="/programs"
        primaryLabel={locale === "id" ? "Lihat Cara Kerja" : "See How It Works"}
        secondaryLabel={locale === "id" ? "Lihat Program" : "Explore Programs"}
        advisorHref="/contact"
        showQuickHelp
        variant="light"
      />
    </>
  );
}