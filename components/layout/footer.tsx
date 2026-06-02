"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useLocale } from "@/components/providers/locale-provider";

export function Footer() {
  const { t } = useLocale();

  const links = [
    { href: "/about", label: "About", labelId: t.nav.home ? null : null },
    { href: "/programs", label: t.nav.programs },
    { href: "/admissions", label: t.nav.admissions },
    { href: "/international-students", label: t.nav.international },
    { href: "/contact", label: t.nav.contact }
  ];

  return (
    <footer className="bg-brand-900 text-white">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold">{t.footer.about}</h3>
            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-300">
              {t.footer.aboutText}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">{t.footer.quickLinks}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About
                </Link>
              </li>
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">{t.footer.contactInfo}</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-none" />
                <span>{siteConfig.address}</span>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-none" />
                <span>{siteConfig.phone}</span>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-none" />
                <span>{siteConfig.email}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">{t.footer.followUs}</h3>
            <div className="mt-4 flex items-center gap-3 text-slate-300">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                <span
                  key={index}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20"
                >
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-400">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}