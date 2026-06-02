"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  Globe2,
  GraduationCap,
  Headphones,
  ShieldCheck,
  Sparkles,
  Users
} from "lucide-react";
import { CtaBanner } from "@/components/sections/cta-banner";
import { GlobalCta } from "@/components/sections/global-cta";
import { newsItems, testimonials } from "@/data/content";
import { siteConfig } from "@/data/site";
import { useLocale } from "@/components/providers/locale-provider";
import { setPreferences } from "@/lib/preferences";

export default function HomePage() {
  const { locale, t } = useLocale();

  const content =
    locale === "id"
      ? {
          heroPrimary: "Daftar Sekarang – Intake Sedang Dibuka",
          heroSecondary: "Lihat Program",
          heroMicrocopy:
            "Intake berikutnya dimulai Oktober 2026 • 50,000+ mahasiswa telah bergabung",
          highlights: [
            {
              icon: GraduationCap,
              title: "100% Pembelajaran Online",
              description:
                "Belajar dari mana saja di dunia dengan platform online kami yang fleksibel."
            },
            {
              icon: Globe2,
              title: "Gelar Diakui Secara Global",
              description:
                "Program terakreditasi yang diakui oleh pemberi kerja di 85+ negara."
            },
            {
              icon: Headphones,
              title: "Dukungan Mahasiswa 24/7",
              description:
                "Bantuan akademik dan teknis tersedia kapan saja."
            },
            {
              icon: Users,
              title: "Komunitas Global",
              description:
                "Terhubung dengan mahasiswa dan dosen dari seluruh dunia."
            }
          ],
          funnelTitle: "Mulai dari Jalur yang Paling Sesuai",
          funnelSubtitle:
            "Kami membantu Anda menemukan langkah berikutnya dengan cepat berdasarkan profil dan tujuan Anda.",
          personas: [
            {
              icon: GraduationCap,
              title: "Saya siswa / calon mahasiswa",
              description:
                "Jelajahi program, cek persyaratan masuk, dan mulai proses pendaftaran Anda.",
              primaryLabel: "Lihat Program",
              primaryHref: "/programs",
              secondaryLabel: "Lihat Admissions",
              secondaryHref: "/admissions",
              preference: {
                preferredCategory: "Undergraduate" as const,
                preferredAudience: "student" as const
              }
            },
            {
              icon: Briefcase,
              title: "Saya profesional yang sedang bekerja",
              description:
                "Temukan program fleksibel yang dirancang untuk peningkatan karier dan pembelajaran online.",
              primaryLabel: "Cari Program Fleksibel",
              primaryHref: "/programs",
              secondaryLabel: "Hubungi Advisor",
              secondaryHref: "/contact",
              preference: {
                preferredCategory: "Distance Learning" as const,
                preferredAudience: "professional" as const
              }
            },
            {
              icon: Globe2,
              title: "Saya mahasiswa internasional",
              description:
                "Akses informasi khusus untuk mahasiswa internasional, termasuk biaya hidup, dokumen, dan panduan pendaftaran.",
              primaryLabel: "International Students",
              primaryHref: "/international-students",
              secondaryLabel: "Lihat Beasiswa",
              secondaryHref: "/international-students",
              preference: {
                preferredCategory: "Graduate" as const,
                preferredAudience: "international" as const
              }
            }
          ],
          quickStartTitle: "Start Here",
          quickStartSubtitle:
            "Akses cepat ke informasi yang paling sering dicari calon mahasiswa.",
          quickLinks: [
            { href: "/programs", label: "Lihat Program" },
            { href: "/admissions", label: "Pendaftaran" },
            { href: "/international-students", label: "Mahasiswa Internasional" },
            { href: "/contact", label: "Kontak" }
          ],
          trustTitle: "Mengapa ribuan mahasiswa memilih kami?",
          trustSubtitle:
            "Website yang baik tidak hanya informatif, tapi juga membantu Anda mengambil keputusan lebih cepat.",
          trustPoints: [
            "Informasi program dan biaya tersedia dengan jelas",
            "Alur admissions lebih mudah dipahami",
            "Jalur khusus mahasiswa internasional tersedia",
            "Quick help dan CTA memudahkan langkah berikutnya"
          ],
          credibilityTitle: "Dipercaya oleh institusi dan mitra global",
          credibilitySubtitle:
            "Tambahkan logo partner resmi nanti. Untuk sekarang gunakan dummy branding sebagai placeholder.",
          accreditationsTitle: "Akreditasi & Pengakuan",
          accreditations: [
            "International Quality Standard",
            "Global Online Learning Accreditation",
            "Trusted by 85+ Countries"
          ],
          storiesTitle: "Cerita Sukses Mahasiswa",
          storiesSubtitle:
            "Dengarkan pengalaman dari komunitas global mahasiswa dan alumni kami.",
          newsTitle: "Berita & Acara Terbaru",
          newsSubtitle: "Update terbaru dari komunitas Global University.",
          newsCta: "Lihat semua"
        }
      : {
          heroPrimary: "Apply Now – Fall Intake Open",
          heroSecondary: "Explore Programs",
          heroMicrocopy:
            "Next intake starts October 2026 • 50,000+ students enrolled",
          highlights: [
            {
              icon: GraduationCap,
              title: "100% Online Learning",
              description:
                "Study from anywhere in the world with our flexible online platform."
            },
            {
              icon: Globe2,
              title: "Globally Recognized Degrees",
              description:
                "Accredited programs accepted by employers in 85+ countries."
            },
            {
              icon: Headphones,
              title: "24/7 Student Support",
              description:
                "Round-the-clock academic and technical assistance."
            },
            {
              icon: Users,
              title: "Global Community",
              description:
                "Connect with students and faculty from around the world."
            }
          ],
          funnelTitle: "Start with the Path That Fits You Best",
          funnelSubtitle:
            "We help you find the right next step quickly based on who you are and what you need.",
          personas: [
            {
              icon: GraduationCap,
              title: "I am a student / prospective applicant",
              description:
                "Explore programs, check admission requirements, and begin your application journey.",
              primaryLabel: "Explore Programs",
              primaryHref: "/programs",
              secondaryLabel: "View Admissions",
              secondaryHref: "/admissions",
              preference: {
                preferredCategory: "Undergraduate" as const,
                preferredAudience: "student" as const
              }
            },
            {
              icon: Briefcase,
              title: "I am a working professional",
              description:
                "Find flexible programs designed for career growth and online learning convenience.",
              primaryLabel: "Find Flexible Programs",
              primaryHref: "/programs",
              secondaryLabel: "Contact Advisor",
              secondaryHref: "/contact",
              preference: {
                preferredCategory: "Distance Learning" as const,
                preferredAudience: "professional" as const
              }
            },
            {
              icon: Globe2,
              title: "I am an international student",
              description:
                "Access dedicated information for international applicants, including living costs, documents, and admissions guidance.",
              primaryLabel: "International Students",
              primaryHref: "/international-students",
              secondaryLabel: "View Scholarships",
              secondaryHref: "/international-students",
              preference: {
                preferredCategory: "Graduate" as const,
                preferredAudience: "international" as const
              }
            }
          ],
          quickStartTitle: "Start Here",
          quickStartSubtitle:
            "Quick access to the information prospective students look for most.",
          quickLinks: [
            { href: "/programs", label: "Explore Programs" },
            { href: "/admissions", label: "Admissions" },
            { href: "/international-students", label: "International Students" },
            { href: "/contact", label: "Contact" }
          ],
          trustTitle: "Why do thousands of students choose us?",
          trustSubtitle:
            "A great university website should not only inform, but also help you make decisions faster.",
          trustPoints: [
            "Program and tuition information is presented clearly",
            "Admissions flow is easier to understand",
            "Dedicated path for international students is available",
            "Quick help and CTA blocks make the next step easier"
          ],
          credibilityTitle: "Trusted by institutions and global partners",
          credibilitySubtitle:
            "Replace these placeholders later with real partner and accreditation logos.",
          accreditationsTitle: "Accreditation & Recognition",
          accreditations: [
            "International Quality Standard",
            "Global Online Learning Accreditation",
            "Trusted by 85+ Countries"
          ],
          storiesTitle: "Student Success Stories",
          storiesSubtitle:
            "Hear from our global community of students and alumni.",
          newsTitle: "Latest News & Events",
          newsSubtitle: "Updates from our global university community.",
          newsCta: "View all"
        };

  const partnerLogos = [
    "EduGlobal",
    "SkillBridge",
    "FutureCampus",
    "LearnSphere",
    "WorldEd",
    "NextPath"
  ];

  return (
    <>
      <section className="bg-brand-gradient py-16 text-white sm:py-24 lg:py-28">
        <div className="container-page grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              {t.home.badge}
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {t.home.title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
              {t.home.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/apply"
                className="rounded-xl bg-white px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                {content.heroPrimary}
              </Link>

              <Link
                href="/programs"
                className="rounded-xl border border-white/30 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {content.heroSecondary}
              </Link>
            </div>

            <p className="mt-4 text-sm text-white/80">
              {content.heroMicrocopy}
            </p>
          </div>

          <div className="card bg-white/10 p-6 text-white backdrop-blur sm:p-8">
            <div className="grid grid-cols-2 gap-4">
              {siteConfig.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 sm:p-5"
                >
                  <div className="text-2xl font-bold sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm text-white/80">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
              <Sparkles className="h-4 w-4" />
              <span>{content.funnelTitle}</span>
            </div>

            <p className="section-copy mx-auto mt-4">
              {content.funnelSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {content.personas.map((item) => (
              <article key={item.title} className="card p-6 sm:p-7">
                <item.icon className="h-10 w-10 text-brand-600" />

                <h3 className="mt-5 text-xl font-semibold text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href={item.primaryHref}
                    onClick={() => setPreferences(item.preference)}
                    className="btn-primary text-center"
                  >
                    {item.primaryLabel}
                  </Link>

                  <Link
                    href={item.secondaryHref}
                    className="btn-secondary text-center"
                  >
                    {item.secondaryLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{t.home.whyTitle}</h2>
            <p className="section-copy mx-auto">{t.home.whySubtitle}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {content.highlights.map((item) => (
              <article key={item.title} className="card p-6">
                <item.icon className="h-10 w-10 text-brand-600" />
                <h3 className="mt-5 text-xl font-semibold text-slate-950">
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

      {/* <section className="section-space bg-white">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.quickStartTitle}</h2>
            <p className="section-copy mx-auto">{content.quickStartSubtitle}</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {content.quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm font-semibold text-slate-800 shadow-soft transition hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section> */}

      <section className="section-space">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <article className="card p-8">
              <h2 className="text-2xl font-bold text-slate-950">
                {content.trustTitle}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {content.trustSubtitle}
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {content.trustPoints.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="card p-8">
              <h2 className="text-2xl font-bold text-slate-950">
                {content.storiesTitle}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {content.storiesSubtitle}
              </p>

              <div className="mt-6 space-y-4">
                {testimonials.slice(0, 2).map((item) => (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-slate-200 p-5"
                  >
                    <div className="text-yellow-500">★★★★★</div>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      “{item.quote}”
                    </p>
                    <div className="mt-4">
                      <div className="font-semibold text-slate-950">
                        {item.name}
                      </div>
                      <div className="text-sm text-slate-500">{item.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.credibilityTitle}</h2>
            <p className="section-copy mx-auto">{content.credibilitySubtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            {partnerLogos.map((logo) => (
              <div
                key={logo}
                className="flex h-20 items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 text-center text-sm font-semibold text-slate-700 shadow-soft"
              >
                {logo}
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="text-center text-xl font-semibold text-slate-950">
              {content.accreditationsTitle}
            </h3>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {content.accreditations.map((item, index) => {
                const icons = [BadgeCheck, ShieldCheck, Award];
                const Icon = icons[index] ?? BadgeCheck;

                return (
                  <div
                    key={item}
                    className="card flex items-start gap-3 p-5"
                  >
                    <Icon className="mt-0.5 h-5 w-5 flex-none text-brand-600" />
                    <span className="text-sm font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.newsTitle}</h2>
            <p className="section-copy mx-auto">{content.newsSubtitle}</p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {newsItems.map((item) => (
              <article key={item.title} className="card p-6">
                <span className="text-sm font-semibold text-brand-700">
                  {item.type}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
                <div className="mt-6 text-sm text-slate-500">{item.date}</div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700"
            >
              {content.newsCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* <GlobalCta
        primaryHref="/apply"
        secondaryHref="/programs"
        primaryLabel={locale === "id" ? "Daftar Sekarang – Intake Dibuka" : "Apply Now – Fall Intake Open"}
        secondaryLabel={locale === "id" ? "Lihat Program" : "Explore Programs"}
        advisorHref="/contact"
        showQuickHelp
        variant="light"
      /> */}

      <CtaBanner />
    </>
  );
}