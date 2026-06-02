"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ProgramCard } from "@/components/ui/program-card";
import { GlobalCta } from "@/components/sections/global-cta";
import { programs } from "@/data/programs";
import { useLocale } from "@/components/providers/locale-provider";
import { getPreferences, setPreferences } from "@/lib/preferences";

type ProgramCategoryFilter =
  | "All Programs"
  | "Undergraduate"
  | "Graduate"
  | "Distance Learning";

export default function ProgramsPage() {
  const { locale } = useLocale();
  const [activeCategory, setActiveCategory] =
    useState<ProgramCategoryFilter>("All Programs");
  const [searchQuery, setSearchQuery] = useState("");
  const [preferenceLoaded, setPreferenceLoaded] = useState(false);

  const content =
    locale === "id"
      ? {
          heroTitle: "Program Kami",
          heroDescription: "Temukan peluang pendidikan kelas dunia.",
          searchPlaceholder: "Cari program...",
          resultsLabel: "program ditemukan",
          emptyTitle: "Program tidak ditemukan",
          emptyDescription:
            "Coba ubah kata kunci pencarian atau pilih kategori lain.",
          preferenceHint:
            "Filter awal disesuaikan dengan minat yang Anda pilih sebelumnya.",
          categories: {
            "All Programs": "Semua Program",
            Undergraduate: "Sarjana",
            Graduate: "Pascasarjana",
            "Distance Learning": "Pembelajaran Jarak Jauh"
          },
          faqTitle: "FAQ Program",
          faqs: [
            {
              q: "Apakah semua program tersedia secara online?",
              a: "Sebagian besar program tersedia online atau hybrid, tergantung jenis programnya."
            },
            {
              q: "Berapa lama durasi program?",
              a: "Durasi bervariasi, mulai dari 6 bulan untuk sertifikat hingga 4 tahun untuk program sarjana."
            }
          ]
        }
      : {
          heroTitle: "Our Programs",
          heroDescription: "Discover world-class education opportunities.",
          searchPlaceholder: "Search programs...",
          resultsLabel: "programs found",
          emptyTitle: "No programs found",
          emptyDescription:
            "Try changing your search keyword or choosing another category.",
          preferenceHint:
            "Your default filter was adjusted based on your previous interest.",
          categories: {
            "All Programs": "All Programs",
            Undergraduate: "Undergraduate",
            Graduate: "Graduate",
            "Distance Learning": "Distance Learning"
          },
          faqTitle: "Programs FAQ",
          faqs: [
            {
              q: "Are all programs fully online?",
              a: "Most programs are available online or hybrid, depending on the program type."
            },
            {
              q: "How long do programs take?",
              a: "Program duration varies from 6-month certificates to 4-year undergraduate degrees."
            }
          ]
        };

  const categoryKeys: ProgramCategoryFilter[] = [
    "All Programs",
    "Undergraduate",
    "Graduate",
    "Distance Learning"
  ];

  useEffect(() => {
    const prefs = getPreferences();

    if (
      prefs.preferredCategory &&
      ["Undergraduate", "Graduate", "Distance Learning"].includes(
        prefs.preferredCategory
      )
    ) {
      setActiveCategory(prefs.preferredCategory as ProgramCategoryFilter);
    }

    setPreferenceLoaded(true);
  }, []);

  useEffect(() => {
    if (!preferenceLoaded) return;

    if (activeCategory !== "All Programs") {
      setPreferences({
        preferredCategory: activeCategory as
          | "Undergraduate"
          | "Graduate"
          | "Distance Learning"
      });
    }
  }, [activeCategory, preferenceLoaded]);

  const filteredPrograms = useMemo(() => {
    return programs.filter((program) => {
      const matchCategory =
        activeCategory === "All Programs" || program.category === activeCategory;

      const query = searchQuery.trim().toLowerCase();

      const matchSearch =
        query.length === 0 ||
        program.title.toLowerCase().includes(query) ||
        program.description.toLowerCase().includes(query) ||
        program.features.some((feature) => feature.toLowerCase().includes(query)) ||
        program.category.toLowerCase().includes(query) ||
        program.bestFor.toLowerCase().includes(query) ||
        program.mode.toLowerCase().includes(query) ||
        program.level.toLowerCase().includes(query) ||
        program.careerOutcomes.some((item) => item.toLowerCase().includes(query));

      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
      <PageHero
        title={content.heroTitle}
        description={content.heroDescription}
      />

      <section className="section-space">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={content.searchPlaceholder}
                className="w-full rounded-2xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-brand-500"
              />
            </div>
          </div>

          {preferenceLoaded && activeCategory !== "All Programs" && (
            <p className="mt-4 text-center text-sm text-brand-700">
              {content.preferenceHint}
            </p>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {categoryKeys.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={
                    isActive
                      ? "rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white"
                      : "rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  }
                >
                  {content.categories[category]}
                </button>
              );
            })}
          </div>

          <div className="mt-6 text-center text-sm text-slate-500">
            {filteredPrograms.length} {content.resultsLabel}
          </div>

          {filteredPrograms.length > 0 ? (
            <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {filteredPrograms.map((program) => (
                <ProgramCard key={program.title} program={program} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <h3 className="text-xl font-semibold text-slate-950">
                {content.emptyTitle}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {content.emptyDescription}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.faqTitle}</h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {content.faqs.map((faq) => (
              <div key={faq.q} className="card p-6">
                <h3 className="font-semibold">{faq.q}</h3>
                <p className="mt-2 text-sm text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GlobalCta
        primaryHref="/apply"
        secondaryHref="/contact"
        primaryLabel={locale === "id" ? "Daftar Sekarang" : "Apply Now"}
        secondaryLabel={locale === "id" ? "Hubungi Advisor" : "Contact Advisor"}
        advisorHref="/contact"
        showQuickHelp
        variant="light"
      />
    </>
  );
}