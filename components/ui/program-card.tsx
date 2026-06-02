"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock3, Check, Wallet, Briefcase } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import type { Program } from "@/data/programs";

export function ProgramCard({ program }: { program: Program }) {
  const { locale } = useLocale();

  return (
    <article className="card overflow-hidden">
      <div className="relative h-52 w-full">
        <Image src={program.image} alt={program.title} fill className="object-cover" />
      </div>

      <div className="p-6">
        {/* CATEGORY */}
        <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          {program.category}
        </span>

        <h3 className="mt-4 text-xl font-bold text-slate-950">
          {program.title}
        </h3>

        <p className="mt-3 text-sm text-slate-600">
          {program.description}
        </p>

        {/* INFO */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
          <span className="flex items-center gap-2">
            <Clock3 className="h-4 w-4" />
            {program.duration}
          </span>
          <span className="flex items-center gap-2">
            <Wallet className="h-4 w-4" />
            {program.price}
          </span>
        </div>

        {/* NEW INFO */}
        <div className="mt-4 text-sm text-slate-600 space-y-1">
          <div>🎯 {program.bestFor}</div>
          <div>📚 {program.mode} • {program.level}</div>
        </div>

        {/* FEATURES */}
        <ul className="mt-4 space-y-2 text-sm text-slate-700">
          {program.features.map((f) => (
            <li key={f} className="flex gap-2">
              <Check className="h-4 w-4 text-brand-600" />
              {f}
            </li>
          ))}
        </ul>

        {/* CAREER OUTCOME */}
        <div className="mt-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Briefcase className="h-4 w-4" />
            {locale === "id" ? "Karier" : "Career Outcomes"}
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            {program.careerOutcomes.map((c) => (
              <span
                key={c}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Link href="/apply" className="btn-primary mt-6 w-full text-center">
          {locale === "id" ? "Daftar Program Ini" : "Apply for This Program"}
        </Link>
      </div>
    </article>
  );
}