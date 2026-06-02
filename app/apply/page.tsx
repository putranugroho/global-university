"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ShieldCheck, Clock3, Save } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { useLocale } from "@/components/providers/locale-provider";

type StepKey = "personal" | "academic" | "review";

export default function ApplyPage() {
  const { locale } = useLocale();
  const [step, setStep] = useState<StepKey>("personal");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const content = useMemo(
    () =>
      locale === "id"
        ? {
            heroTitle: "Daftar Sekarang",
            heroDescription: "Mulai proses pendaftaran Anda bersama Global University.",
            introTitle: "Aplikasi hanya butuh sekitar 10 menit",
            introDescription:
              "Kami membuat proses pendaftaran lebih sederhana agar Anda bisa mulai lebih cepat.",
            steps: {
              personal: "Informasi Pribadi",
              academic: "Informasi Akademik",
              review: "Review & Submit"
            },
            labels: {
              fullName: "Nama Lengkap",
              email: "Alamat Email",
              phone: "Nomor Telepon",
              country: "Negara",
              program: "Program yang Diminati",
              level: "Jenjang Studi",
              english: "Kemampuan Bahasa Inggris",
              notes: "Catatan Tambahan",
              back: "Kembali",
              next: "Lanjut",
              submit: "Kirim Aplikasi",
              previewTitle: "Ringkasan Aplikasi",
              previewDescription:
                "Periksa kembali informasi Anda sebelum melanjutkan ke submit final.",
              trustTitle: "Mengapa proses apply ini aman?",
              trustItems: [
                "Tidak ada pembayaran untuk memulai aplikasi",
                "Proses aman dan mudah dipahami",
                "Bisa dikembangkan menjadi save & continue nanti"
              ],
              helperTitle: "Butuh bantuan sebelum submit?",
              helperText:
                "Tim admissions kami siap membantu Anda memilih program dan memahami persyaratan pendaftaran.",
              helperCta: "Hubungi Admissions Team",
              faqTitle: "FAQ Apply",
              progressLabel: "Progress",
              formError: "Mohon lengkapi field yang masih wajib diisi.",
              submitSuccess: "Siap untuk submit final."
            },
            placeholders: {
              fullName: "Masukkan nama lengkap",
              email: "Masukkan email aktif",
              phone: "Masukkan nomor telepon",
              country: "Contoh: Indonesia",
              program: "Contoh: MBA / Computer Science",
              notes: "Tulis pertanyaan atau informasi tambahan"
            },
            options: {
              level: ["Sarjana", "Pascasarjana", "Sertifikat"],
              english: ["TOEFL", "IELTS", "Belum ada", "Lainnya"]
            },
            validations: {
              required: "Field ini wajib diisi",
              email: "Format email belum valid"
            },
            faqs: [
              {
                q: "Apakah saya harus membayar untuk memulai aplikasi?",
                a: "Tidak. Anda bisa memulai aplikasi tanpa pembayaran di tahap awal."
              },
              {
                q: "Berapa lama waktu yang dibutuhkan?",
                a: "Versi awal formulir ini dirancang agar dapat diisi dalam sekitar 10 menit."
              },
              {
                q: "Apakah saya bisa menghubungi tim admissions dulu?",
                a: "Ya. Jika masih ragu, Anda bisa menghubungi tim admissions sebelum submit."
              }
            ]
          }
        : {
            heroTitle: "Apply Now",
            heroDescription: "Begin your application with Global University.",
            introTitle: "Your application takes about 10 minutes",
            introDescription:
              "We designed the admissions flow to be simple, clear, and conversion-friendly.",
            steps: {
              personal: "Personal Information",
              academic: "Academic Information",
              review: "Review & Submit"
            },
            labels: {
              fullName: "Full Name",
              email: "Email Address",
              phone: "Phone Number",
              country: "Country",
              program: "Program of Interest",
              level: "Study Level",
              english: "English Proficiency",
              notes: "Additional Notes",
              back: "Back",
              next: "Next",
              submit: "Submit Application",
              previewTitle: "Application Summary",
              previewDescription:
                "Review your information before moving to the final submission step.",
              trustTitle: "Why is this application process safe?",
              trustItems: [
                "No payment is required to start your application",
                "The process is secure and easy to understand",
                "It can later be expanded into save & continue"
              ],
              helperTitle: "Need help before submitting?",
              helperText:
                "Our admissions team can help you choose a program and understand the entry requirements.",
              helperCta: "Contact Admissions Team",
              faqTitle: "Apply FAQ",
              progressLabel: "Progress",
              formError: "Please complete the required fields before continuing.",
              submitSuccess: "Ready for final submission."
            },
            placeholders: {
              fullName: "Enter your full name",
              email: "Enter your active email",
              phone: "Enter your phone number",
              country: "Example: Indonesia",
              program: "Example: MBA / Computer Science",
              notes: "Write any question or additional information"
            },
            options: {
              level: ["Undergraduate", "Graduate", "Certificate"],
              english: ["TOEFL", "IELTS", "Not yet available", "Other"]
            },
            validations: {
              required: "This field is required",
              email: "Please enter a valid email address"
            },
            faqs: [
              {
                q: "Do I need to pay to start my application?",
                a: "No. You can begin your application without making a payment at the first step."
              },
              {
                q: "How long does this take?",
                a: "This starter flow is designed so the first version can be completed in about 10 minutes."
              },
              {
                q: "Can I contact admissions before submitting?",
                a: "Yes. If you are unsure, you can contact the admissions team before submission."
              }
            ]
          },
    [locale]
  );

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "",
    program: "",
    level: "",
    english: "",
    notes: ""
  });

  const stepOrder: StepKey[] = ["personal", "academic", "review"];
  const currentIndex = stepOrder.indexOf(step);
  const progressPercent = ((currentIndex + 1) / stepOrder.length) * 100;

  function updateField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function validateCurrentStep() {
    const nextErrors: Record<string, string> = {};

    if (step === "personal") {
      if (!form.fullName.trim()) nextErrors.fullName = content.validations.required;
      if (!form.email.trim()) {
        nextErrors.email = content.validations.required;
      } else if (!/\S+@\S+\.\S+/.test(form.email)) {
        nextErrors.email = content.validations.email;
      }
      if (!form.phone.trim()) nextErrors.phone = content.validations.required;
      if (!form.country.trim()) nextErrors.country = content.validations.required;
    }

    if (step === "academic") {
      if (!form.program.trim()) nextErrors.program = content.validations.required;
      if (!form.level.trim()) nextErrors.level = content.validations.required;
      if (!form.english.trim()) nextErrors.english = content.validations.required;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function goNext() {
    if (!validateCurrentStep()) return;
    if (currentIndex < stepOrder.length - 1) {
      setStep(stepOrder[currentIndex + 1]);
    }
  }

  function goBack() {
    if (currentIndex > 0) {
      setStep(stepOrder[currentIndex - 1]);
    }
  }

  return (
    <>
      <PageHero title={content.heroTitle} description={content.heroDescription} />

      <section className="section-space bg-white">
        <div className="container-page grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="card p-5 sm:p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-950">{content.introTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {content.introDescription}
              </p>

              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{content.labels.progressLabel}</span>
                  <span className="text-slate-500">{Math.round(progressPercent)}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200">
                  <div
                    className="h-2 rounded-full bg-slate-950 transition-all"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mb-8 grid gap-3 sm:grid-cols-3">
              {stepOrder.map((item, index) => {
                const isActive = step === item;
                const isDone = currentIndex > index;

                return (
                  <div
                    key={item}
                    className={`rounded-2xl border p-4 text-sm ${
                      isActive
                        ? "border-slate-950 bg-slate-950 text-white"
                        : isDone
                        ? "border-brand-200 bg-brand-50 text-brand-700"
                        : "border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    <div className="font-semibold">{index + 1}</div>
                    <div className="mt-1">{content.steps[item]}</div>
                  </div>
                );
              })}
            </div>

            {step === "personal" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <input
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                    placeholder={content.placeholders.fullName}
                  />
                  {errors.fullName && <p className="mt-2 text-xs text-red-600">{errors.fullName}</p>}
                </div>

                <div>
                  <input
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                    placeholder={content.placeholders.email}
                  />
                  {errors.email && <p className="mt-2 text-xs text-red-600">{errors.email}</p>}
                </div>

                <div>
                  <input
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                    placeholder={content.placeholders.phone}
                  />
                  {errors.phone && <p className="mt-2 text-xs text-red-600">{errors.phone}</p>}
                </div>

                <div>
                  <input
                    value={form.country}
                    onChange={(e) => updateField("country", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                    placeholder={content.placeholders.country}
                  />
                  {errors.country && <p className="mt-2 text-xs text-red-600">{errors.country}</p>}
                </div>
              </div>
            )}

            {step === "academic" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <input
                    value={form.program}
                    onChange={(e) => updateField("program", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                    placeholder={content.placeholders.program}
                  />
                  {errors.program && <p className="mt-2 text-xs text-red-600">{errors.program}</p>}
                </div>

                <div>
                  <select
                    value={form.level}
                    onChange={(e) => updateField("level", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                  >
                    <option value="">{content.labels.level}</option>
                    {content.options.level.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.level && <p className="mt-2 text-xs text-red-600">{errors.level}</p>}
                </div>

                <div>
                  <select
                    value={form.english}
                    onChange={(e) => updateField("english", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                  >
                    <option value="">{content.labels.english}</option>
                    {content.options.english.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.english && <p className="mt-2 text-xs text-red-600">{errors.english}</p>}
                </div>

                <div className="sm:col-span-2">
                  <textarea
                    value={form.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                    className="min-h-36 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
                    placeholder={content.placeholders.notes}
                  />
                </div>
              </div>
            )}

            {step === "review" && (
              <div>
                <h3 className="text-xl font-semibold text-slate-950">
                  {content.labels.previewTitle}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {content.labels.previewDescription}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    [content.labels.fullName, form.fullName],
                    [content.labels.email, form.email],
                    [content.labels.phone, form.phone],
                    [content.labels.country, form.country],
                    [content.labels.program, form.program],
                    [content.labels.level, form.level]
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl bg-slate-50 p-4">
                      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        {label}
                      </div>
                      <div className="mt-1 text-sm text-slate-900">{value || "-"}</div>
                    </div>
                  ))}
                  <div className="rounded-2xl bg-slate-50 p-4 sm:col-span-2">
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {content.labels.notes}
                    </div>
                    <div className="mt-1 text-sm text-slate-900">{form.notes || "-"}</div>
                  </div>
                </div>

                <p className="mt-5 text-sm font-medium text-brand-700">
                  {content.labels.submitSuccess}
                </p>
              </div>
            )}

            {Object.keys(errors).length > 0 && step !== "review" && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {content.labels.formError}
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={goBack}
                disabled={currentIndex === 0}
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {content.labels.back}
              </button>

              {step !== "review" ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  {content.labels.next}
                </button>
              ) : (
                <button
                  type="button"
                  className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  {content.labels.submit}
                </button>
              )}
            </div>
          </article>

          <aside className="space-y-6">
            <article className="card p-6">
              <h3 className="text-xl font-semibold text-slate-950">
                {content.labels.trustTitle}
              </h3>

              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 flex-none text-brand-600" />
                  <p className="text-sm leading-6 text-slate-600">
                    {content.labels.trustItems[0]}
                  </p>
                </div>
                <div className="flex gap-3">
                  <Clock3 className="mt-0.5 h-5 w-5 flex-none text-brand-600" />
                  <p className="text-sm leading-6 text-slate-600">
                    {content.labels.trustItems[1]}
                  </p>
                </div>
                <div className="flex gap-3">
                  <Save className="mt-0.5 h-5 w-5 flex-none text-brand-600" />
                  <p className="text-sm leading-6 text-slate-600">
                    {content.labels.trustItems[2]}
                  </p>
                </div>
              </div>
            </article>

            <article className="card p-6">
              <h3 className="text-xl font-semibold text-slate-950">
                {content.labels.helperTitle}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {content.labels.helperText}
              </p>

              <a
                href="/contact"
                className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {content.labels.helperCta}
              </a>
            </article>

            <article className="card p-6">
              <h3 className="text-xl font-semibold text-slate-950">
                {content.labels.faqTitle}
              </h3>
              <div className="mt-4 space-y-4">
                {content.faqs.map((faq) => (
                  <div key={faq.q} className="rounded-2xl bg-slate-50 p-4">
                    <div className="font-semibold text-slate-950">{faq.q}</div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="card p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-brand-600" />
                <div>
                  <h4 className="font-semibold text-slate-950">Multi-step ready</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {locale === "id"
                      ? "Halaman ini sudah siap dikembangkan ke submit API, validasi, save draft, dan progress tracking."
                      : "This page is ready to be extended into API submission, validation, save draft, and progress tracking."}
                  </p>
                </div>
              </div>
            </article>
          </aside>
        </div>
      </section>
    </>
  );
}