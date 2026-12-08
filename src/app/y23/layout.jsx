import "@/shared/styles/styles.css"
import "@/years/y23/styles/year.css"
import { makeSiteSettings } from "@/shared/make-site-settings"

const title = makeSiteSettings.title ?? "KLEF Academic Registration Portal"
// Shown in link previews (WhatsApp, Telegram, search results).
const description =
  makeSiteSettings.description ??
  "Planning portal for KL University Y23 CSE-2 students (Fourth Year, Semester 8, 2026-27 Even). Choose your electives and rank your preferred faculty before ERP registration."
const socialImage = makeSiteSettings.openGraph?.image ?? "/icon-512.png"

export const metadata = {
  title,
  description,
  manifest: "/y23/manifest.webmanifest",
  appleWebApp: { capable: true, title: "KLEF Portal", statusBarStyle: "default" },
  openGraph: {
    type: "website",
    siteName: "KL University",
    url: "/y23",
    title,
    description,
    images: [{ url: socialImage, width: 512, height: 512, alt: "KL University logo" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [socialImage],
  },
}

export const viewport = { themeColor: "#26364A" }

export default function Y23Layout({ children }) {
  return children
}
