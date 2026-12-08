import "@/shared/styles/styles.css"
import "@/years/y24/styles/year.css"
import { makeSiteSettings } from "@/shared/make-site-settings"

const title = makeSiteSettings.title ?? "KLEF Academic Registration Portal"
const description =
  makeSiteSettings.description ??
  "KL University CSE-2: choose your semester subjects and faculty preferences."
const socialImage = makeSiteSettings.openGraph?.image ?? "/y24/assets/share-preview.png"

export const metadata = {
  title,
  description,
  icons: {
    icon: "/y24/favicon.png",
    shortcut: "/y24/favicon.png",
    apple: "/y24/favicon.png",
  },
  openGraph: {
    title,
    description,
    images: socialImage ? [socialImage] : undefined,
  },
  twitter: socialImage
    ? {
        card: "summary_large_image",
        title,
        description,
        images: [socialImage],
      }
    : undefined,
}

export default function Y24Layout({ children }) {
  return children
}
