"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/components/providers/locale-provider";

export function QuickHelp() {
  const [open, setOpen] = useState(false);
  const { locale } = useLocale();

  const content =
    locale === "id"
      ? {
          programs: "Program",
          admissions: "Pendaftaran",
          international: "Mahasiswa Internasional",
          contact: "Kontak"
        }
      : {
          programs: "Programs",
          admissions: "Admissions",
          international: "International Students",
          contact: "Contact"
        };

  useEffect(() => {
    const handler = () => setOpen(true);

    window.addEventListener("open-quick-help", handler);

    return () => {
      window.removeEventListener("open-quick-help", handler);
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="rounded-full bg-slate-950 px-4 py-3 text-white shadow-lg"
      >
        ?
      </button>

      {open && (
        <div className="mt-2 flex w-56 flex-col gap-2 rounded-xl bg-white p-4 shadow-xl">
          <Link href="/programs" onClick={() => setOpen(false)}>
            {content.programs}
          </Link>
          <Link href="/admissions" onClick={() => setOpen(false)}>
            {content.admissions}
          </Link>
          <Link href="/international-students" onClick={() => setOpen(false)}>
            {content.international}
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)}>
            {content.contact}
          </Link>
        </div>
      )}
    </div>
  );
}