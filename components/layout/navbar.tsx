"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";

type NavChild = {
  label: string;
  href: string;
};

type NavGroup = {
  label: string;
  href: string;
  children: NavChild[];
};

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);

  const navGroups: NavGroup[] = [
    {
      label: "Study",
      href: "/programs",
      children: [
        { label: "Programs Directory", href: "/programs" },
        { label: "Undergraduate", href: "/programs" },
        { label: "Master", href: "/programs" },
        { label: "PhD", href: "/programs" },
        { label: "Exchange / Short Course", href: "/programs" },
        { label: "Online / Blended", href: "/programs" },
        { label: "Faculties", href: "/about" },
        { label: "Academic Calendar", href: "/how-it-works" }
      ]
    },
    {
      label: "Admissions",
      href: "/admissions",
      children: [
        { label: "International Applicants", href: "/international-students" },
        { label: "Entry Requirements", href: "/admissions" },
        { label: "English Proficiency", href: "/admissions" },
        { label: "Required Documents", href: "/international-students" },
        { label: "How to Apply", href: "/how-it-works" },
        { label: "Application Deadlines", href: "/admissions" },
        { label: "Visa & Immigration", href: "/international-students" }
      ]
    },
    {
      label: "Tuition",
      href: "/admissions",
      children: [
        { label: "Tuition Fees", href: "/admissions" },
        { label: "Scholarships", href: "/international-students" },
        { label: "Cost of Living", href: "/international-students" },
        { label: "Payment Methods", href: "/admissions" }
      ]
    },
    {
      label: "Student Life",
      href: "/support-services",
      children: [
        { label: "Accommodation", href: "/international-students" },
        { label: "Campus Facilities", href: "/support-services" },
        { label: "Student Support Services", href: "/support-services" },
        { label: "Health & Insurance", href: "/support-services" },
        { label: "Student Stories", href: "/student-journey" }
      ]
    },
    {
      label: "About",
      href: "/about",
      children: [
        { label: "University Profile", href: "/about" },
        { label: "Rankings & Accreditation", href: "/about" },
        { label: "Partnerships", href: "/research" },
        { label: "Contact International Office", href: "/contact" }
      ]
    }
  ];

  const isGroupActive = (group: NavGroup) => {
    if (pathname === group.href) return true;
    return group.children.some((item) => pathname === item.href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-2 font-bold text-slate-950"
        >
          <GraduationCap className="h-5 w-5 text-brand-600" />
          <span className="whitespace-nowrap text-base font-bold">
            Global University
          </span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-0 xl:flex">
          <Link
            href="/"
            className={cn(
              "whitespace-nowrap rounded-xl px-2.5 py-2 text-m font-semibold transition",
              pathname === "/"
                ? "text-brand-600"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
            )}
          >
            Home
          </Link>

          {navGroups.map((group) => {
            const active = isGroupActive(group);

            return (
              <div key={group.label} className="group relative">
                <Link
                  href={group.href}
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-2.5 py-2 text-m font-semibold transition",
                    active
                      ? "text-brand-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                  )}
                >
                  {group.label}
                  <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
                </Link>

                <div className="invisible absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                  <div className="mb-2 border-b border-slate-100 px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {group.label}
                  </div>

                  <div className="grid gap-1">
                    {group.children.map((child) => (
                      <Link
                        key={`${group.label}-${child.label}`}
                        href={child.href}
                        className="rounded-xl px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "id" : "en")}
            className="hidden items-center gap-1.5 whitespace-nowrap text-xs text-slate-600 md:flex"
          >
            <Globe className="h-4 w-4" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <Link
            href="/contact"
            className="hidden whitespace-nowrap rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 lg:inline-flex"
          >
            Request Info
          </Link>

          <Link
            href="/apply"
            className="hidden whitespace-nowrap rounded-xl bg-slate-950 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 sm:inline-flex"
          >
            Apply Now
          </Link>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(!open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 text-slate-700 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white p-4 xl:hidden">
          <nav className="flex max-h-[calc(100vh-5rem)] flex-col gap-3 overflow-y-auto">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Home
            </Link>

            {navGroups.map((group) => (
              <details key={group.label} className="rounded-xl border border-slate-200">
                <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-3 text-sm font-semibold text-slate-800">
                  <span>{group.label}</span>
                  <ChevronDown className="h-4 w-4" />
                </summary>

                <div className="border-t border-slate-100 px-3 py-2">
                  <Link
                    href={group.href}
                    onClick={() => setOpen(false)}
                    className="mb-2 block rounded-lg bg-slate-50 px-3 py-2 text-sm font-medium text-brand-700"
                  >
                    View {group.label}
                  </Link>

                  {group.children.map((child) => (
                    <Link
                      key={`${group.label}-${child.label}`}
                      href={child.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </details>
            ))}

            <button
              type="button"
              onClick={() => setLocale(locale === "en" ? "id" : "en")}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-600"
            >
              <Globe className="h-4 w-4" />
              <span>{locale.toUpperCase()}</span>
            </button>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-slate-300 px-4 py-2 text-center text-sm font-semibold text-slate-700"
            >
              Request Information
            </Link>

            <Link
              href="/apply"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-slate-950 px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Apply Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}