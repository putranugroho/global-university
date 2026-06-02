"use client";

import { PageHero } from "@/components/sections/page-hero";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { GlobalCta } from "@/components/sections/global-cta";
import { useLocale } from "@/components/providers/locale-provider";

export default function AdmissionsPage() {
  const { locale } = useLocale();

  const content =
    locale === "id"
      ? {
          heroTitle: "Pendaftaran",
          heroDescription: "Mulai perjalanan Anda bersama Global University.",
          undergraduateTitle: "Program Sarjana",
          graduateTitle: "Program Pascasarjana",
          requirements: {
            undergraduate: [
              "Ijazah SMA/sederajat",
              "IPK minimum 2.5 (skala 4.0)",
              "Kemampuan bahasa Inggris (TOEFL 79+/IELTS 6.0+)",
              "Personal statement"
            ],
            graduate: [
              "Gelar sarjana dari institusi terakreditasi",
              "IPK minimum 3.0 (skala 4.0)",
              "Kemampuan bahasa Inggris (TOEFL 90+/IELTS 6.5+)",
              "2 surat rekomendasi"
            ]
          },
          processTitle: "Proses Pendaftaran",
          steps: [
            "Isi Formulir Pendaftaran Online",
            "Unggah Dokumen",
            "Review Aplikasi",
            "Terima Keputusan",
            "Daftar Ulang"
          ],
          stepDescriptions: [
            "Lengkapi formulir pendaftaran online dengan informasi pribadi dan akademik Anda.",
            "Unggah seluruh dokumen yang dibutuhkan termasuk transkrip dan skor tes.",
            "Tim admissions kami akan meninjau aplikasi Anda (biasanya 2–4 minggu).",
            "Anda akan menerima keputusan penerimaan melalui email.",
            "Terima penawaran Anda dan selesaikan proses daftar ulang untuk memulai studi."
          ],
          tuitionTitle: "Biaya Kuliah",
          tuitionDescription:
            "Biaya kuliah bervariasi tergantung program. Kami menawarkan harga yang kompetitif bagi mahasiswa internasional dengan rencana pembayaran fleksibel dan peluang beasiswa.",
          fees: [
            { label: "Sarjana", value: "$7,500-10,000", note: "per tahun" },
            { label: "Pascasarjana", value: "$12,000-18,000", note: "per tahun" },
            { label: "Sertifikat", value: "$2,000-5,000", note: "total" }
          ],
          faqTitle: "FAQ Pendaftaran",
          faqs: [
            {
              question: "Berapa lama proses review aplikasi?",
              answer:
                "Biasanya proses review membutuhkan waktu sekitar 2–4 minggu setelah seluruh dokumen lengkap diterima."
            },
            {
              question: "Apakah mahasiswa internasional bisa mendaftar?",
              answer:
                "Ya. Global University menerima mahasiswa internasional dan menyediakan panduan pendaftaran serta dukungan dokumen yang relevan."
            },
            {
              question: "Apakah tersedia beasiswa atau cicilan pembayaran?",
              answer:
                "Ya. Kami menyediakan peluang beasiswa serta beberapa opsi pembayaran fleksibel tergantung program yang dipilih."
            },
            {
              question: "Apakah saya bisa mendaftar sebelum semua dokumen lengkap?",
              answer:
                "Anda dapat memulai aplikasi lebih awal, tetapi proses peninjauan biasanya baru berjalan penuh setelah semua dokumen wajib diunggah."
            }
          ]
        }
      : {
          heroTitle: "Admissions",
          heroDescription: "Start your journey with Global University.",
          undergraduateTitle: "Undergraduate Programs",
          graduateTitle: "Graduate Programs",
          requirements: {
            undergraduate: [
              "High school diploma or equivalent",
              "Minimum GPA of 2.5 (on a 4.0 scale)",
              "English proficiency (TOEFL 79+/IELTS 6.0+)",
              "Personal statement"
            ],
            graduate: [
              "Bachelor's degree from accredited institution",
              "Minimum GPA of 3.0 (on a 4.0 scale)",
              "English proficiency (TOEFL 90+/IELTS 6.5+)",
              "2 letters of recommendation"
            ]
          },
          processTitle: "Application Process",
          steps: [
            "Submit Online Application",
            "Upload Documents",
            "Application Review",
            "Receive Decision",
            "Enroll"
          ],
          stepDescriptions: [
            "Complete our online application form with your personal and academic information.",
            "Submit all required documents including transcripts and test scores.",
            "Our admissions team will review your application (typically 2–4 weeks).",
            "You’ll receive your admission decision via email.",
            "Accept your offer and complete enrollment to begin your studies."
          ],
          tuitionTitle: "Tuition & Fees",
          tuitionDescription:
            "Tuition fees vary by program. We offer competitive pricing for international students with flexible payment plans and scholarship opportunities.",
          fees: [
            { label: "Undergraduate", value: "$7,500-10,000", note: "per year" },
            { label: "Graduate", value: "$12,000-18,000", note: "per year" },
            { label: "Certificates", value: "$2,000-5,000", note: "total" }
          ],
          faqTitle: "Admissions FAQ",
          faqs: [
            {
              question: "How long does the application review take?",
              answer:
                "The review process typically takes around 2–4 weeks after all required documents have been submitted."
            },
            {
              question: "Can international students apply?",
              answer:
                "Yes. Global University welcomes international students and provides application guidance and relevant document support."
            },
            {
              question: "Are scholarships or installment plans available?",
              answer:
                "Yes. We offer scholarship opportunities and flexible payment options depending on the selected program."
            },
            {
              question: "Can I apply before all documents are ready?",
              answer:
                "You may start your application early, but the formal review usually proceeds once all required documents have been uploaded."
            }
          ]
        };

  return (
    <>
      <div className="container-page pt-6">
        <Breadcrumb />
      </div>

      <PageHero title={content.heroTitle} description={content.heroDescription} />

      <section className="section-space bg-white">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <article className="card p-8">
            <h2 className="text-2xl font-bold text-slate-950">{content.undergraduateTitle}</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              {content.requirements.undergraduate.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </article>

          <article className="card p-8">
            <h2 className="text-2xl font-bold text-slate-950">{content.graduateTitle}</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              {content.requirements.graduate.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.processTitle}</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {content.steps.map((step, index) => (
              <article key={step} className="card p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-lg font-bold text-brand-700">
                  {index + 1}
                </div>
                <h3 className="mt-4 font-semibold text-slate-950">{step}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {content.stepDescriptions[index]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.tuitionTitle}</h2>
            <p className="section-copy mx-auto">{content.tuitionDescription}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {content.fees.map((item) => (
              <article key={item.label} className="card p-8 text-center">
                <h3 className="text-xl font-semibold text-slate-950">{item.label}</h3>
                <div className="mt-4 text-3xl font-bold text-brand-700">{item.value}</div>
                <div className="mt-2 text-sm text-slate-500">{item.note}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.faqTitle}</h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {content.faqs.map((faq) => (
              <article key={faq.question} className="card p-6">
                <h3 className="text-lg font-semibold text-slate-950">{faq.question}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GlobalCta
        primaryHref="/apply"
        secondaryHref="/contact"
        primaryLabel={locale === "id" ? "Daftar Sekarang" : "Apply Now"}
        secondaryLabel={locale === "id" ? "Hubungi Tim Admissions" : "Contact Admissions Team"}
        advisorHref="/contact"
        showQuickHelp
        variant="light"
      />
    </>
  );
}