"use client";

import type { Locale } from "@/src/shared/i18n/config";

export async function exportElementToPdf({
  filename = "tezcv.pdf",
  locale,
}: {
  filename?: string;
  locale: Locale;
}) {
  // Reliable PDF flow (works with Tailwind v4 lab()/oklab()):
  // open a dedicated print route that renders the CV using the same app styles,
  // then user saves as PDF from the browser print dialog.
  const url = `/${locale}/builder/print?filename=${encodeURIComponent(filename)}`;
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) throw new Error("Popup blocked");
}
