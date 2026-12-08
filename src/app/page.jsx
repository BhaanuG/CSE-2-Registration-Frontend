import "./picker.css"

export const metadata = {
  title: "KLEF CSE-2 Registrations",
  description: "Choose your year to open your registration portal.",
}

// Plain <a> links on purpose: a full page load keeps one year's CSS from staying on the other year's pages.
const years = [
  { href: "/y23/4-2/GBS.php", label: "Y23", name: "Fourth Year", meta: "Semester 4-2" },
  { href: "/y24/3-2/GBS.php", label: "Y24", name: "Third Year", meta: "Semester 3-2" },
]

export default function YearPickerPage() {
  return (
    <div className="picker-page">
      <main className="picker-main">
        <div className="picker-brand">
          <img src="/klef-official-logo.png" alt="KLEF university logo" />
          <div>
            <strong>Koneru Lakshmaiah Education Foundation</strong>
            <span>Deemed to be University</span>
          </div>
        </div>

        <section className="picker-intro">
          <p className="picker-eyebrow">Portal Access</p>
          <h1 className="picker-title">Choose your year</h1>
          <p className="picker-lead">
            Select your batch to sign in, choose your subjects and record your faculty preferences.
          </p>
        </section>

        <ul className="picker-cards">
          {years.map((year) => (
            <li key={year.label}>
              <a className="picker-card" href={year.href}>
                <span className="picker-card-year">{year.label}</span>
                <span className="picker-card-name">{year.name}</span>
                <span className="picker-card-meta">{year.meta}</span>
                <span className="picker-card-go">Open portal &rarr;</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <footer className="picker-footer">KL University, CSE-2 registrations</footer>
    </div>
  )
}
