"use client";

import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { useLocale } from "@/components/providers/locale-provider";

export default function InternationalStudentsPage() {
  const { locale } = useLocale();

  const content =
    locale === "id"
      ? {
          heroTitle: "Mahasiswa Internasional",
          heroDescription:
            "Bergabunglah dengan komunitas pembelajar global dari 85+ negara.",
          reasonsTitle: "Mengapa Belajar Bersama Kami?",
          reasons: [
            {
              title: "Pendidikan Kelas Dunia",
              description:
                "Gelar yang diakui secara internasional dan diterima oleh pemberi kerja di 85+ negara."
            },
            {
              title: "Jaringan Global",
              description:
                "Terhubung dengan mahasiswa dan dosen dari seluruh dunia."
            },
            {
              title: "Biaya Terjangkau",
              description:
                "Biaya kuliah kompetitif dengan rencana pembayaran yang fleksibel."
            },
            {
              title: "Tersedia Beasiswa",
              description:
                "Beasiswa berbasis prestasi yang mencakup 25–75% biaya kuliah."
            }
          ],
          scholarshipsTitle: "Beasiswa untuk Mahasiswa Internasional",
          scholarshipsSubtitle:
            "Kami menawarkan beasiswa kompetitif untuk membantu membuat pendidikan Anda lebih terjangkau.",
          scholarships: [
            {
              title: "International Excellence Scholarship",
              coverage: "75% biaya kuliah",
              criteria: "IPK 3.7+, prestasi akademik/non-akademik unggul"
            },
            {
              title: "Global Leaders Scholarship",
              coverage: "50% biaya kuliah",
              criteria: "IPK 3.5+, pengalaman kepemimpinan"
            },
            {
              title: "International Merit Award",
              coverage: "25% biaya kuliah",
              criteria: "IPK 3.0+, rekam akademik yang baik"
            }
          ],
          documentsTitle: "Dokumen yang Dibutuhkan",
          documents: [
            "Transkrip akademik",
            "Skor tes kemampuan bahasa Inggris",
            "Salinan paspor",
            "Statement of purpose"
          ],
          visaTitle: "Dukungan Visa",
          visaText:
            "Kantor internasional kami memberikan panduan dan dukungan menyeluruh terkait kebutuhan visa. Karena ini adalah universitas online, sebagian besar mahasiswa belajar dari negara asalnya dan tidak memerlukan visa pelajar.",
          livingTitle: "Estimasi Biaya Hidup",
          livingItems: [
            "Akomodasi: $300–$800",
            "Makanan: $200–$400",
            "Transportasi: $50–$150",
            "Internet: $20–$50"
          ],
          livingNote:
            "Catatan: Mahasiswa distance learning dapat belajar langsung dari negara asalnya.",
          countryCostTitle: "Perbandingan Biaya per Negara",
          countryCostSubtitle:
            "Ini adalah simulasi biaya bulanan untuk membantu calon mahasiswa memperkirakan kebutuhan hidup.",
          countryCosts: [
            {
              country: "Indonesia",
              living: "$300–$500",
              note: "Cocok untuk pembelajar online yang tinggal di rumah atau shared living."
            },
            {
              country: "United Kingdom",
              living: "$800–$1,200",
              note: "Biaya cenderung lebih tinggi terutama untuk sewa dan transportasi."
            },
            {
              country: "United States",
              living: "$1,000–$1,500",
              note: "Biaya sangat bergantung pada kota dan tipe tempat tinggal."
            }
          ],
          scenarioTitle: "Skenario Mahasiswa yang Realistis",
          scenarios: [
            {
              title: "Mahasiswa Online dari Indonesia",
              description:
                "Belajar dari rumah, biaya hidup lebih rendah, fokus pada biaya kuliah dan internet."
            },
            {
              title: "Mahasiswa Internasional yang Relokasi",
              description:
                "Perlu mempertimbangkan akomodasi, transportasi, kebutuhan sehari-hari, dan biaya adaptasi awal."
            },
            {
              title: "Profesional yang Bekerja",
              description:
                "Memilih program fleksibel sambil bekerja penuh waktu, sehingga biaya peluang lebih rendah."
            }
          ],
          applyTitle: "Cara Mendaftar sebagai Mahasiswa Internasional",
          applySteps: [
            {
              title: "Pilih Program",
              description:
                "Telusuri program yang paling sesuai dengan minat, tujuan karier, dan latar belakang akademik Anda."
            },
            {
              title: "Siapkan Dokumen",
              description:
                "Lengkapi dokumen penting seperti transkrip, paspor, skor bahasa Inggris, dan statement of purpose."
            },
            {
              title: "Ajukan Pendaftaran",
              description:
                "Isi formulir pendaftaran online dan unggah semua dokumen yang dibutuhkan."
            },
            {
              title: "Tunggu Review",
              description:
                "Tim admissions akan meninjau aplikasi Anda dan menghubungi Anda jika ada dokumen tambahan."
            }
          ],
          faqTitle: "FAQ Mahasiswa Internasional",
          faqs: [
            {
              question: "Apakah saya harus datang ke kampus secara fisik?",
              answer:
                "Tidak selalu. Karena model pembelajaran utama berbasis online, banyak mahasiswa dapat belajar dari negara asalnya."
            },
            {
              question: "Apakah tersedia beasiswa untuk mahasiswa internasional?",
              answer:
                "Ya. Kami menyediakan beberapa skema beasiswa berdasarkan prestasi akademik dan potensi kepemimpinan."
            },
            {
              question: "Apakah saya tetap perlu menunjukkan kemampuan bahasa Inggris?",
              answer:
                "Ya. Sebagian besar program mensyaratkan bukti kemampuan bahasa Inggris seperti TOEFL atau IELTS."
            },
            {
              question: "Apakah informasi biaya hidup tetap relevan untuk mahasiswa online?",
              answer:
                "Ya. Informasi ini tetap berguna bagi calon mahasiswa yang ingin relokasi atau membandingkan total biaya studi."
            }
          ]
        }
      : {
          heroTitle: "International Students",
          heroDescription:
            "Join a global community of learners from 85+ countries.",
          reasonsTitle: "Why Study with Us?",
          reasons: [
            {
              title: "World-Class Education",
              description:
                "Internationally recognized degrees accepted by employers in 85+ countries."
            },
            {
              title: "Global Network",
              description:
                "Connect with students and faculty from around the world."
            },
            {
              title: "Affordable Tuition",
              description:
                "Competitive pricing with flexible payment plans."
            },
            {
              title: "Scholarships Available",
              description:
                "Merit-based scholarships covering 25–75% of tuition."
            }
          ],
          scholarshipsTitle: "Scholarships for International Students",
          scholarshipsSubtitle:
            "We offer competitive scholarships to help make your education affordable.",
          scholarships: [
            {
              title: "International Excellence Scholarship",
              coverage: "75% tuition coverage",
              criteria: "GPA 3.7+, outstanding achievements"
            },
            {
              title: "Global Leaders Scholarship",
              coverage: "50% tuition coverage",
              criteria: "GPA 3.5+, leadership experience"
            },
            {
              title: "International Merit Award",
              coverage: "25% tuition coverage",
              criteria: "GPA 3.0+, strong academic record"
            }
          ],
          documentsTitle: "Required Documents",
          documents: [
            "Academic transcripts",
            "English proficiency test scores",
            "Copy of passport",
            "Statement of purpose"
          ],
          visaTitle: "Visa Support",
          visaText:
            "Our international office provides comprehensive visa guidance and support. As an online university, most students study from their home countries and do not require a student visa.",
          livingTitle: "Living Cost Estimate",
          livingItems: [
            "Accommodation: $300–$800",
            "Food: $200–$400",
            "Transport: $50–$150",
            "Internet: $20–$50"
          ],
          livingNote:
            "Note: Distance learning students can study from their home country.",
          countryCostTitle: "Cost Comparison by Country",
          countryCostSubtitle:
            "These sample monthly estimates help applicants understand realistic living cost expectations.",
          countryCosts: [
            {
              country: "Indonesia",
              living: "$300–$500",
              note: "Suitable for online learners staying at home or in shared living."
            },
            {
              country: "United Kingdom",
              living: "$800–$1,200",
              note: "Costs are generally higher, especially for rent and transportation."
            },
            {
              country: "United States",
              living: "$1,000–$1,500",
              note: "Costs vary significantly depending on city and accommodation type."
            }
          ],
          scenarioTitle: "Realistic Student Scenarios",
          scenarios: [
            {
              title: "Online Student from Indonesia",
              description:
                "Studies from home with lower monthly living expenses and focuses mainly on tuition and internet access."
            },
            {
              title: "International Student Relocating",
              description:
                "Needs to plan for accommodation, transport, daily expenses, and initial relocation costs."
            },
            {
              title: "Working Professional",
              description:
                "Chooses a flexible online program while keeping a full-time job, lowering opportunity cost."
            }
          ],
          applyTitle: "How to Apply as an International Student",
          applySteps: [
            {
              title: "Choose a Program",
              description:
                "Browse programs that best fit your interests, career goals, and academic background."
            },
            {
              title: "Prepare Documents",
              description:
                "Gather important documents such as transcripts, passport copy, English test scores, and statement of purpose."
            },
            {
              title: "Submit Application",
              description:
                "Complete the online application form and upload all required documents."
            },
            {
              title: "Wait for Review",
              description:
                "Our admissions team will review your application and contact you if additional documents are needed."
            }
          ],
          faqTitle: "International Student FAQ",
          faqs: [
            {
              question: "Do I need to come to campus physically?",
              answer:
                "Not necessarily. Since the main learning model is online, many students can study from their home country."
            },
            {
              question: "Are scholarships available for international students?",
              answer:
                "Yes. We offer several scholarship schemes based on academic merit and leadership potential."
            },
            {
              question: "Do I still need proof of English proficiency?",
              answer:
                "Yes. Most programs require proof of English proficiency such as TOEFL or IELTS."
            },
            {
              question: "Is living cost information still relevant for online students?",
              answer:
                "Yes. This information is still helpful for applicants considering relocation or comparing the total cost of study."
            }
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
            <h2 className="section-title">{content.reasonsTitle}</h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {content.reasons.map((item) => (
              <article key={item.title} className="card p-5 sm:p-6">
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
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.scholarshipsTitle}</h2>
            <p className="section-copy mx-auto">
              {content.scholarshipsSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {content.scholarships.map((item) => (
              <article key={item.title} className="card p-5 text-center sm:p-6">
                <h3 className="text-xl font-semibold text-slate-950">
                  {item.title}
                </h3>
                <div className="mt-4 text-2xl font-bold text-brand-700">
                  {item.coverage}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Criteria: {item.criteria}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <article className="card p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-950">
              {content.documentsTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              {content.documents.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </article>

          <article className="card p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-950">
              {content.visaTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              {content.visaText}
            </p>
          </article>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <article className="card p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-950">
              {content.livingTitle}
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-4">
              {content.livingItems.map((item) => (
                <div key={item} className="rounded-xl border p-4 text-sm text-slate-700">
                  {item}
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm text-slate-500">{content.livingNote}</p>
          </article>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.countryCostTitle}</h2>
            <p className="section-copy mx-auto">{content.countryCostSubtitle}</p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {content.countryCosts.map((item) => (
              <article key={item.country} className="card p-5 sm:p-6">
                <h3 className="text-xl font-semibold text-slate-950">{item.country}</h3>
                <div className="mt-3 text-2xl font-bold text-brand-700">{item.living}</div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.scenarioTitle}</h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {content.scenarios.map((item) => (
              <article key={item.title} className="card p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.applyTitle}</h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {content.applySteps.map((step, index) => (
              <article key={step.title} className="card p-5 sm:p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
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

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {content.faqs.map((faq) => (
              <article key={faq.question} className="card p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-slate-950">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}