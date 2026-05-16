const skills = [
  'Python',
  'SQL',
  'Data Analytics',
  'Exploratory Data Analysis',
  'Data Mining',
  'Tableau',
  'Pandas',
  'Seaborn',
  'PostgreSQL',
]

function App() {
  return (
    <main className="min-h-screen bg-[#f7f4ee] px-3 py-3 font-sans text-[#313131] sm:px-4 sm:py-6">
      <div className="mx-auto w-full max-w-6xl">
        <nav
          className="flex items-start justify-between gap-5 py-3.5 sm:items-center"
          aria-label="Portfolio navigation"
        >
          <a
            className="grid size-11 place-items-center rounded-full border border-[#ded8cc] bg-white font-extrabold text-[#0a4f4a]"
            href="#home"
            aria-label="Khansa Shahzadi home"
          >
            KS
          </a>
          <div className="flex flex-wrap justify-end gap-1.5 text-sm text-[#6d6a64] sm:text-[0.95rem]">
            <a
              className="rounded-full px-3 py-2 hover:bg-[#f0ece4] hover:text-[#161616] focus:bg-[#f0ece4] focus:text-[#161616] focus:outline-none sm:px-3.5"
              href="#about"
            >
              About
            </a>
            <a
              className="rounded-full px-3 py-2 hover:bg-[#f0ece4] hover:text-[#161616] focus:bg-[#f0ece4] focus:text-[#161616] focus:outline-none sm:px-3.5"
              href="#skills"
            >
              Skills
            </a>
            <a
              className="rounded-full px-3 py-2 hover:bg-[#f0ece4] hover:text-[#161616] focus:bg-[#f0ece4] focus:text-[#161616] focus:outline-none sm:px-3.5"
              href="#contact"
            >
              Contact
            </a>
          </div>
        </nav>

        <section
          className="grid gap-6 py-8 md:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] md:py-16"
          id="home"
        >
          <div className="rounded-lg border border-[#ded8cc] bg-[linear-gradient(135deg,rgba(15,118,110,0.12),transparent_36%),#ffffff] p-7 shadow-[0_22px_60px_rgba(49,43,34,0.12)] sm:p-10 lg:p-14">
            <p className="mb-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0a4f4a]">
              Portfolio
            </p>
            <h1 className="mb-3 max-w-3xl text-5xl font-bold leading-[0.9] tracking-normal text-[#161616] sm:text-7xl lg:text-[6.8rem]">
              Khansa Shahzadi
            </h1>
            <p className="mb-5 text-xl font-bold text-[#0a4f4a] sm:text-3xl">
              Aspiring Software Engineer | Data Analytics | Python
            </p>
            <p className="max-w-2xl text-base leading-8 text-[#6d6a64] sm:text-lg">
              Final year BS Computer Science student at FAST-NUCES with a strong
              interest in data analytics, Python programming, SQL, exploratory
              data analysis, and practical software development.
            </p>
            <div className="mt-8 flex flex-wrap gap-3" aria-label="Primary links">
              <a
                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#0f766e] px-5 py-3 font-extrabold leading-none text-white hover:bg-[#0a4f4a] focus:bg-[#0a4f4a] focus:outline-none sm:w-auto"
                href="linkedin.com/in/khansa-shahzadi-39089826a"
                target="_blank"
                rel="noreferrer"
              >
                View LinkedIn
              </a>
              <a
                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#ded8cc] bg-white px-5 py-3 font-extrabold leading-none text-[#161616] hover:border-[#0f766e] focus:border-[#0f766e] focus:outline-none sm:w-auto"
                href="#contact"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div
            className="flex min-h-full flex-col justify-between gap-7 rounded-lg border border-[#ded8cc] bg-[#173f3b] p-6 text-[#ecf7f5] shadow-[0_22px_60px_rgba(49,43,34,0.12)] sm:p-9"
            aria-label="Profile summary"
          >
            <div
              className="grid size-28 place-items-center rounded-full border border-white/20 bg-white/10 text-4xl font-black text-white"
              aria-hidden="true"
            >
              KS
            </div>
            <div>
              <p className="mb-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#9dd8d1]">
                Current focus
              </p>
              <h2 className="text-2xl font-bold leading-tight tracking-normal text-white sm:text-4xl">
                Turning data, code, and creativity into useful digital work.
              </h2>
            </div>
            <ul className="grid gap-2.5">
              <li className="rounded-lg border border-white/15 bg-white/10 px-3.5 py-3">
                BS Computer Science, FAST-NUCES
              </li>
              <li className="rounded-lg border border-white/15 bg-white/10 px-3.5 py-3">
                CGPA 3.32 / 4.0
              </li>
              <li className="rounded-lg border border-white/15 bg-white/10 px-3.5 py-3">
                Dean's List of Honors, twice
              </li>
            </ul>
          </div>
        </section>

        <section
          className="grid gap-6 py-7 md:grid-cols-2"
          id="about"
          aria-labelledby="about-title"
        >
          <article className="rounded-lg border border-[#ded8cc] bg-white p-6 sm:p-9">
            <p className="mb-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0a4f4a]">
              About
            </p>
            <h2
              className="mb-3.5 text-2xl font-bold leading-tight tracking-normal text-[#161616] sm:text-4xl"
              id="about-title"
            >
              A practical learner with an analytical mindset.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-[#6d6a64] sm:text-lg">
              I am building a career at the intersection of software engineering
              and data. My academic work has strengthened my foundation in
              programming, database concepts, data mining, and exploratory
              analysis, while my project work helps me turn concepts into clear,
              usable outcomes.
            </p>
          </article>

          <article
            className="rounded-lg border border-[#ded8cc] bg-white p-6 sm:p-9"
            id="skills"
            aria-labelledby="skills-title"
          >
            <p className="mb-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0a4f4a]">
              Skills
            </p>
            <h2
              className="mb-3.5 text-2xl font-bold leading-tight tracking-normal text-[#161616] sm:text-4xl"
              id="skills-title"
            >
              Areas I am developing
            </h2>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <span
                  className="rounded-full border border-[#ded8cc] bg-[#f0ece4] px-3.5 py-2 font-bold text-[#0a4f4a]"
                  key={skill}
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        </section>

        <section className="grid gap-6 py-7 md:grid-cols-2" aria-label="Experience and interests">
          <article className="rounded-lg border border-[#ded8cc] bg-white p-6 sm:p-9">
            <p className="mb-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0a4f4a]">
              Experience
            </p>
            <h2 className="mb-3.5 text-2xl font-bold leading-tight tracking-normal text-[#161616] sm:text-4xl">
              Teaching, communication, and campaign work
            </h2>
            <p className="max-w-2xl text-base leading-8 text-[#6d6a64] sm:text-lg">
              As a Teaching Assistant, I designed quizzes, assignments, and
              projects while teaching programming fundamentals to international
              students. At KREATIVEND, I worked as a Social Media Manager, leading
              campaigns and competitor analysis across multiple platforms.
            </p>
          </article>

          <article className="rounded-lg border border-[#ded8cc] bg-white p-6 sm:p-9">
            <p className="mb-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0a4f4a]">
              Creative Work
            </p>
            <h2 className="mb-3.5 text-2xl font-bold leading-tight tracking-normal text-[#161616] sm:text-4xl">
              Photography and visual storytelling
            </h2>
            <p className="max-w-2xl text-base leading-8 text-[#6d6a64] sm:text-lg">
              I am actively involved with the FAST Photography Society and work as
              a part-time photographer, specializing in social event coverage.
              This creative work strengthens how I observe details, frame stories,
              and communicate visually.
            </p>
          </article>
        </section>

        <section
          className="my-7 rounded-lg border border-[#ded8cc] bg-[linear-gradient(135deg,rgba(15,118,110,0.1),transparent_40%),#ffffff] p-6 sm:p-10"
          aria-label="Awards and certifications"
        >
          <p className="mb-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0a4f4a]">
            Awards & Certifications
          </p>
          <h2 className="max-w-4xl text-2xl font-bold leading-tight tracking-normal text-[#161616] sm:text-4xl">
            Dean's List, Tableau, Python statistics, Pandas, Seaborn, and PostgreSQL.
          </h2>
        </section>

        <section
          className="flex flex-col items-start justify-between gap-7 rounded-lg border border-[#ded8cc] bg-white p-6 sm:p-10 md:flex-row md:items-center"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div>
            <p className="mb-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0a4f4a]">
              Contact
            </p>
            <h2
              className="mb-3.5 text-2xl font-bold leading-tight tracking-normal text-[#161616] sm:text-4xl"
              id="contact-title"
            >
              Let us connect
            </h2>
            <p className="max-w-2xl text-base leading-8 text-[#6d6a64] sm:text-lg">
              I am open to software engineering opportunities, data analytics
              projects, internships, collaborations, and professional connections.
            </p>
          </div>
          <a
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#0f766e] px-5 py-3 font-extrabold leading-none text-white hover:bg-[#0a4f4a] focus:bg-[#0a4f4a] focus:outline-none sm:w-auto"
            href="https://www.linkedin.com/in/khansa-shahzadi-39089826a/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn Profile
          </a>
        </section>
      </div>
    </main>
  )
}

export default App
