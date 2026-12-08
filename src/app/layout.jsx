import React from "react"
import { Cormorant_Garamond, Inter } from "next/font/google"
import Script from "next/script"
import { BodyCustomCode, renderHeadCustomCode } from "@/shared/make-custom-code"
import {
  makeSiteSettings,
  sanitizeHtmlAttribute,
} from "@/shared/make-site-settings"

// Root layout: html, body, fonts and site-wide scripts only. Each year's CSS is imported by its own
// layout (src/app/y23/layout.jsx, src/app/y24/layout.jsx) so it never loads on another year's pages.

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["500", "600"],
})

const title = makeSiteSettings.title ?? "KLEF CSE-2 Registrations"
const description =
  makeSiteSettings.description ??
  "KL University CSE-2 registration portals. Choose your year to continue."
const googleAnalyticsId = sanitizeHtmlAttribute(
  makeSiteSettings.analytics?.googleAnalyticsId,
)

export const metadata = {
  metadataBase: new URL("https://cse2registrations.klef.me"),
  title,
  description,
  robots:
    makeSiteSettings.robots?.index === false
      ? { follow: false, index: false }
      : undefined,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
}

export default function RootLayout({ children }) {
  const { customScripts, accessibility } = makeSiteSettings

  return (
    <html
      lang={makeSiteSettings.language ?? "en"}
      className={`${inter.variable} ${cormorant.variable}`}
    >
      <head>
        {renderHeadCustomCode(customScripts?.headStart, "head-start")}
        {googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${googleAnalyticsId}');
              `}
            </Script>
          </>
        )}
        {renderHeadCustomCode(customScripts?.headEnd, "head-end")}
      </head>
      <body className="antialiased">
        {accessibility?.addBypassLinks && (
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-black"
          >
            Skip to content
          </a>
        )}
        <BodyCustomCode
          html={customScripts?.bodyStart}
          position="start"
        />
        {children}
        <BodyCustomCode html={customScripts?.bodyEnd} position="end" />
      </body>
    </html>
  )
}
