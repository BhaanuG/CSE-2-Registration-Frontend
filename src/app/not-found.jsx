// Root not-found page. Styled inline on purpose: no stylesheet is attached to the root layout, so no
// year's (or the picker's) CSS leaks onto the other pages.
const page = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "48px clamp(24px, 6vw, 64px)",
  background: "#fefce8",
  color: "#263449",
  fontFamily: "var(--font-inter), Inter, sans-serif",
}
const eyebrow = { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: "#a16207" }
const heading = { margin: "20px 0 16px", fontFamily: '"Newsreader", serif', fontSize: 56, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.045em", color: "#1c1917" }
const lead = { maxWidth: 560, margin: 0, color: "#57534e", fontSize: 17, lineHeight: 1.7 }
const back = { marginTop: 24, fontWeight: 700, color: "#356ae6", textDecoration: "none" }

export default function NotFound() {
  return (
    <main style={page}>
      <p style={eyebrow}>404</p>
      <h1 style={heading}>Page Not Found</h1>
      <p style={lead}>The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <div>
        <a style={back} href="/">
          &larr; Back to Home
        </a>
      </div>
    </main>
  )
}
