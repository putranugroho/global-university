"use client";

import { usePathname } from "next/navigation";

export function Breadcrumb() {
  const path = usePathname().split("/").filter(Boolean);

  return (
    <div className="text-sm text-gray-500 mb-4">
      Home {path.map((p, i) => " / " + p)}
    </div>
  );
}