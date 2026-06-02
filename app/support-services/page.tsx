"use client";

import { PageHero } from "@/components/sections/page-hero";
import { useLocale } from "@/components/providers/locale-provider";

export default function SupportServicesPage() {
  const { locale } = useLocale();

  const content =
    locale === "id"
      ? {
          heroTitle: "Layanan Dukungan Mahasiswa",
          heroDescription:
            "Dukungan komprehensif untuk membantu Anda sukses dalam perjalanan akademik.",
          services: [
            ["Bimbingan Akademik", "Pendampingan satu per satu untuk pemilihan mata kuliah, perencanaan studi, dan keberhasilan akademik."],
            ["Tutor Online", "Terhubung dengan tutor ahli 24/7 untuk dukungan belajar yang lebih personal."],
            ["Perpustakaan Digital", "Akses jutaan buku, jurnal, dan database riset secara online."],
            ["Dukungan Teknis", "Bantuan sepanjang waktu untuk platform pembelajaran online dan kendala teknologi."],
            ["Layanan Karier", "Bantuan penyusunan CV, persiapan wawancara, dan dukungan penempatan kerja."],
            ["Komunitas Mahasiswa", "Bergabung dengan forum online, kelompok belajar, dan kegiatan virtual bersama mahasiswa dari seluruh dunia."]
          ],
          supportTitle: "Dukungan 24/7 Tersedia",
          supportDescription:
            "Baik Anda belajar larut malam maupun pagi hari, tim dukungan kami selalu siap membantu.",
          supportStats: [
            { value: "24/7", label: "Dukungan Online" },
            { value: "< 2h", label: "Waktu Respons" },
            { value: "95%", label: "Tingkat Kepuasan" }
          ],
          libraryTitle: "Sumber Daya Perpustakaan Digital",
          libraryStats: [
            { value: "5M+", label: "E-Book" },
            { value: "50K+", label: "Jurnal" },
            { value: "100+", label: "Database" },
            { value: "24/7", label: "Akses" }
          ],
          faqTitle: "FAQ Layanan Dukungan",
          faqs: [
            {
              q: "Bagaimana cara menghubungi support?",
              a: "Anda bisa menghubungi support melalui halaman Contact atau menggunakan Quick Help."
            },
            {
              q: "Apakah tutoring tersedia untuk semua mahasiswa?",
              a: "Ya, layanan tutoring dan academic support disiapkan untuk membantu berbagai kebutuhan belajar."
            },
            {
              q: "Bagaimana jika saya mengalami masalah teknis?",
              a: "Tim technical support kami siap membantu jika Anda mengalami kendala pada platform atau akses belajar."
            }
          ]
        }
      : {
          heroTitle: "Student Support Services",
          heroDescription:
            "Comprehensive support to help you succeed in your academic journey.",
          services: [
            ["Academic Advising", "One-on-one guidance for course selection, program planning, and academic success."],
            ["Online Tutoring", "Connect with expert tutors 24/7 for personalized learning support."],
            ["Digital Library", "Access millions of books, journals, and research databases online."],
            ["Technical Support", "Round-the-clock assistance with online learning platform and technology issues."],
            ["Career Services", "Resume building, interview prep, and job placement assistance."],
            ["Student Community", "Join online forums, study groups, and virtual events with peers worldwide."]
          ],
          supportTitle: "24/7 Support Available",
          supportDescription:
            "Whether you're studying late at night or early in the morning, our support team is always here to help.",
          supportStats: [
            { value: "24/7", label: "Online Support" },
            { value: "< 2h", label: "Response Time" },
            { value: "95%", label: "Satisfaction Rate" }
          ],
          libraryTitle: "Digital Library Resources",
          libraryStats: [
            { value: "5M+", label: "E-Books" },
            { value: "50K+", label: "Journals" },
            { value: "100+", label: "Databases" },
            { value: "24/7", label: "Access" }
          ],
          faqTitle: "Support Services FAQ",
          faqs: [
            {
              q: "How can I contact support?",
              a: "You can reach support through the Contact page or by using Quick Help."
            },
            {
              q: "Is tutoring available for all students?",
              a: "Yes, tutoring and academic support are designed to help a broad range of student needs."
            },
            {
              q: "What if I face technical issues?",
              a: "Our technical support team is available to help with platform access or online learning issues."
            }
          ]
        };

  return (
    <>
      <PageHero title={content.heroTitle} description={content.heroDescription} />

      <section className="section-space bg-white">
        <div className="container-page grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {content.services.map(([title, description]) => (
            <article key={title} className="card p-6">
              <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <article className="card p-8">
            <h2 className="text-2xl font-bold text-slate-950">{content.supportTitle}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{content.supportDescription}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {content.supportStats.map((item) => (
                <div key={item.label} className="rounded-2xl bg-slate-50 p-5 text-center">
                  <div className="text-2xl font-bold text-brand-700">{item.value}</div>
                  <div className="mt-2 text-sm text-slate-600">{item.label}</div>
                </div>
              ))}
            </div>
          </article>

          <article className="card p-8">
            <h2 className="text-2xl font-bold text-slate-950">{content.libraryTitle}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {content.libraryStats.map((item) => (
                <div key={item.label} className="rounded-2xl bg-slate-50 p-5 text-center">
                  <div className="text-2xl font-bold text-brand-700">{item.value}</div>
                  <div className="mt-2 text-sm text-slate-600">{item.label}</div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.faqTitle}</h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {content.faqs.map((faq) => (
              <article key={faq.q} className="card p-6">
                <h3 className="font-semibold text-slate-950">{faq.q}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}