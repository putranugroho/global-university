"use client";

import { PageHero } from "@/components/sections/page-hero";
import { useLocale } from "@/components/providers/locale-provider";

export default function AboutPage() {
  const { locale } = useLocale();

  const content =
    locale === "id"
      ? {
          heroTitle: "Tentang Global University",
          heroDescription:
            "Memberdayakan mahasiswa di seluruh dunia melalui pendidikan jarak jauh yang mudah diakses dan berkualitas tinggi.",
          missionTitle: "Misi Kami",
          missionText:
            "Menyediakan pendidikan jarak jauh kelas dunia yang mampu menghilangkan batas geografis dan menciptakan peluang bagi mahasiswa secara global. Kami berkomitmen menghadirkan program yang inovatif, mudah diakses, dan terjangkau untuk mempersiapkan mahasiswa meraih sukses di dunia yang saling terhubung.",
          visionTitle: "Visi Kami",
          visionText:
            "Menjadi institusi global terdepan untuk pendidikan online, yang diakui atas keunggulan dalam pengajaran, riset, dan hasil mahasiswa. Kami membayangkan masa depan di mana pendidikan berkualitas dapat diakses oleh semua orang, di mana saja, untuk mengubah kehidupan dan komunitas di seluruh dunia.",
          valuesTitle: "Nilai-Nilai Inti Kami",
          values: [
            {
              title: "Keunggulan",
              description:
                "Kami menjaga standar tertinggi dalam pendidikan dan terus berupaya untuk berkembang."
            },
            {
              title: "Jangkauan Global",
              description:
                "Program kami menghubungkan mahasiswa dari 85+ negara, menciptakan lingkungan belajar yang benar-benar beragam."
            },
            {
              title: "Berpusat pada Mahasiswa",
              description:
                "Setiap keputusan yang kami ambil memprioritaskan keberhasilan mahasiswa dan hasil pembelajaran."
            },
            {
              title: "Inovasi",
              description:
                "Kami memanfaatkan teknologi dan metode pengajaran baru untuk meningkatkan pengalaman belajar."
            }
          ],
          historyTitle: "Sejarah Kami",
          historyParagraphs: [
            "Didirikan pada tahun 1995, Global University memulai perjalanannya sebagai institusi pelopor yang berfokus pada penyediaan pendidikan berkualitas bagi para profesional yang bekerja melalui pembelajaran jarak jauh. Dari awalnya hanya 500 mahasiswa, kini berkembang menjadi komunitas global yang dinamis dengan lebih dari 50.000 mahasiswa dari 85+ negara.",
            "Selama bertahun-tahun, kami terus mengembangkan program dan teknologi untuk menjawab kebutuhan mahasiswa dan tuntutan pasar kerja global yang terus berubah. Saat ini, kami menawarkan lebih dari 120 program di berbagai disiplin ilmu, semuanya dirancang dengan fleksibilitas dan keunggulan sebagai prioritas utama."
          ]
        }
      : {
          heroTitle: "About Global University",
          heroDescription:
            "Empowering students worldwide through accessible, high-quality distance education.",
          missionTitle: "Our Mission",
          missionText:
            "To provide world-class distance education that breaks down geographical barriers and creates opportunities for students globally. We are committed to delivering innovative, accessible, and affordable programs that prepare students for success in an interconnected world.",
          visionTitle: "Our Vision",
          visionText:
            "To be the leading global institution for online education, recognized for excellence in teaching, research, and student outcomes. We envision a future where quality education is accessible to everyone, everywhere, transforming lives and communities worldwide.",
          valuesTitle: "Our Core Values",
          values: [
            {
              title: "Excellence",
              description:
                "We maintain the highest standards in education and continuously strive for improvement."
            },
            {
              title: "Global Reach",
              description:
                "Our programs connect students from 85+ countries, creating a truly diverse learning environment."
            },
            {
              title: "Student-Centered",
              description:
                "Every decision we make prioritizes student success and learning outcomes."
            },
            {
              title: "Innovation",
              description:
                "We embrace new technologies and teaching methods to enhance the learning experience."
            }
          ],
          historyTitle: "Our History",
          historyParagraphs: [
            "Founded in 1995, Global University began as a pioneering institution focused on making quality education accessible to working professionals through distance learning. What started with just 500 students has grown into a thriving global community of over 50,000 students from 85+ countries.",
            "Over the years, we have continuously evolved our programs and technology to meet the changing needs of our students and the global job market. Today, we offer over 120 programs across various disciplines, all designed with flexibility and excellence in mind."
          ]
        };

  return (
    <>
      <PageHero
        title={content.heroTitle}
        description={content.heroDescription}
      />

      <section className="section-space bg-white">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <article className="card p-8">
            <h2 className="text-2xl font-bold text-slate-950">
              {content.missionTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              {content.missionText}
            </p>
          </article>

          <article className="card p-8">
            <h2 className="text-2xl font-bold text-slate-950">
              {content.visionTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              {content.visionText}
            </p>
          </article>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <div className="text-center">
            <h2 className="section-title">{content.valuesTitle}</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {content.values.map((value) => (
              <article key={value.title} className="card p-6">
                <h3 className="text-xl font-semibold text-slate-950">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <article className="card p-8 sm:p-10">
            <h2 className="text-3xl font-bold text-slate-950">
              {content.historyTitle}
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600">
              {content.historyParagraphs[0]}
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              {content.historyParagraphs[1]}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}