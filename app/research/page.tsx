"use client";

import { PageHero } from "@/components/sections/page-hero";
import { useLocale } from "@/components/providers/locale-provider";

export default function ResearchPage() {
  const { locale } = useLocale();

  const content =
    locale === "id"
      ? {
          heroTitle: "Riset & Inovasi",
          heroDescription:
            "Mendorong kemajuan ilmu pengetahuan dan menciptakan solusi untuk tantangan global.",
          areasTitle: "Bidang Riset",
          areasSubtitle:
            "Dosen dan mahasiswa kami terlibat dalam riset mutakhir di berbagai disiplin ilmu.",
          researchAreas: [
            {
              title: "Kecerdasan Buatan & Machine Learning",
              description:
                "Mengembangkan teknologi AI dan penerapannya dalam pendidikan, kesehatan, dan bisnis."
            },
            {
              title: "Bisnis Global & Ekonomi",
              description:
                "Mempelajari pasar internasional, kebijakan perdagangan, dan praktik bisnis berkelanjutan."
            },
            {
              title: "Inovasi Pendidikan Jarak Jauh",
              description:
                "Meneliti praktik terbaik dan teknologi untuk meningkatkan efektivitas pembelajaran online."
            },
            {
              title: "Komunikasi Lintas Budaya",
              description:
                "Mengeksplorasi strategi komunikasi yang efektif dalam lingkungan global yang beragam."
            }
          ],
          partnersTitle: "Kemitraan Global",
          partners: [
            ["Global Tech Institute", "Riset Teknologi", "Amerika Serikat"],
            ["International Business School", "Bisnis & Ekonomi", "Inggris"],
            ["Asia-Pacific University Network", "Inovasi Pendidikan", "Singapura"],
            ["European Research Council", "Riset Multi-disiplin", "Uni Eropa"]
          ],
          impactTitle: "Dampak Riset",
          impact: [
            { value: "500+", label: "Publikasi Ilmiah" },
            { value: "150+", label: "Proyek Riset Aktif" },
            { value: "30+", label: "Institusi Mitra" }
          ]
        }
      : {
          heroTitle: "Research & Innovation",
          heroDescription:
            "Advancing knowledge and creating solutions for global challenges.",
          areasTitle: "Research Areas",
          areasSubtitle:
            "Our faculty and students are engaged in cutting-edge research across multiple disciplines.",
          researchAreas: [
            {
              title: "Artificial Intelligence & Machine Learning",
              description:
                "Advancing AI technologies and their applications in education, healthcare, and business."
            },
            {
              title: "Global Business & Economics",
              description:
                "Studying international markets, trade policies, and sustainable business practices."
            },
            {
              title: "Distance Education Innovation",
              description:
                "Researching best practices and technologies for online learning effectiveness."
            },
            {
              title: "Cross-Cultural Communication",
              description:
                "Exploring effective communication strategies in diverse, global environments."
            }
          ],
          partnersTitle: "Global Partnerships",
          partners: [
            ["Global Tech Institute", "Technology Research", "United States"],
            ["International Business School", "Business & Economics", "United Kingdom"],
            ["Asia-Pacific University Network", "Education Innovation", "Singapore"],
            ["European Research Council", "Multi-disciplinary Research", "European Union"]
          ],
          impactTitle: "Research Impact",
          impact: [
            { value: "500+", label: "Published Papers" },
            { value: "150+", label: "Active Research Projects" },
            { value: "30+", label: "Partner Institutions" }
          ]
        };

  return (
    <>
      <PageHero
        title={content.heroTitle}
        description={content.heroDescription}
      />

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.areasTitle}</h2>
            <p className="section-copy mx-auto">{content.areasSubtitle}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {content.researchAreas.map((item) => (
              <article key={item.title} className="card p-6">
                <h3 className="text-xl font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="card p-8">
            <h2 className="text-2xl font-bold text-slate-950">
              {content.partnersTitle}
            </h2>

            <div className="mt-6 space-y-4">
              {content.partners.map(([name, field, location]) => (
                <div key={name} className="rounded-2xl border border-slate-200 p-5">
                  <div className="font-semibold text-slate-950">{name}</div>
                  <div className="mt-1 text-sm text-slate-600">{field}</div>
                  <div className="mt-1 text-sm text-slate-500">{location}</div>
                </div>
              ))}
            </div>
          </article>

          <article className="card p-8">
            <h2 className="text-2xl font-bold text-slate-950">
              {content.impactTitle}
            </h2>

            <div className="mt-6 space-y-4">
              {content.impact.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-slate-50 p-6 text-center"
                >
                  <div className="text-3xl font-bold text-brand-700">
                    {item.value}
                  </div>
                  <div className="mt-2 text-sm text-slate-600">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}