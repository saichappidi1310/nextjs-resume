export default function ResumePage() {
  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg overflow-hidden">

        {/* ── HEADER ────────────────────────────────────────────────── */}
        <header className="bg-slate-800 text-white px-8 py-10">
          <h1 className="text-4xl font-bold tracking-tight mb-1">
            Saimrunal Chappidi
          </h1>
          <p className="text-slate-300 text-sm mt-2">
            Business Analytics &amp; Information Systems · Cybersecurity Concentration
          </p>
          <address className="not-italic mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-300">
            <span>Tampa, FL</span>
            <a
              href="mailto:saimrunal@outlook.com"
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              saimrunal@outlook.com
            </a>
            <a
              href="tel:+18136255625"
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              (813) 625-5625
            </a>
          </address>
        </header>

        <div className="px-8 py-8 space-y-8">

          {/* ── EDUCATION ─────────────────────────────────────────────── */}
          <section aria-labelledby="education-heading">
            <h2
              id="education-heading"
              className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4"
            >
              Education
            </h2>

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
              <div>
                <h3 className="text-base font-semibold text-slate-800">
                  University of South Florida
                </h3>
                <p className="text-sm text-slate-600 mt-0.5">
                  B.S. — Business Analytics and Information Systems
                </p>
                <ul className="mt-1 text-sm text-slate-600 list-disc list-inside space-y-0.5">
                  <li>Concentration: Cybersecurity</li>
                  <li>GPA: 3.8</li>
                </ul>
              </div>
              <div className="text-sm text-slate-500 sm:text-right shrink-0">
                <p>Tampa, FL</p>
                <p>Expected May 2027</p>
              </div>
            </div>
          </section>

          <hr className="border-slate-100" />

          {/* ── EXPERIENCE ────────────────────────────────────────────── */}
          <section aria-labelledby="experience-heading">
            <h2
              id="experience-heading"
              className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4"
            >
              Experience
            </h2>

            <div className="space-y-6">

              {/* One Attain */}
              <article>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                  <div>
                    <h3 className="text-base font-semibold text-slate-800">
                      One Attain Inc.
                    </h3>
                    <p className="text-sm font-medium text-slate-600">
                      Data Analyst Intern
                    </p>
                  </div>
                  <div className="text-sm text-slate-500 sm:text-right shrink-0">
                    <p>Irving, TX</p>
                    <p>Jun 2024 – Aug 2024</p>
                  </div>
                </div>
                <ul className="mt-2 text-sm text-slate-600 list-disc list-inside space-y-1">
                  <li>
                    Queried and cleaned large datasets using SQL, improving data
                    accuracy for performance tracking and client-facing reports.
                  </li>
                  <li>
                    Automated weekly KPI reports (employee performance, client
                    satisfaction) in Excel and Tableau, reducing manual effort and
                    improving reporting efficiency by 8%.
                  </li>
                  <li>
                    Developed advanced Tableau dashboards with multiple interactive
                    filters and parameters for the Customer Retention team.
                  </li>
                </ul>
              </article>

              {/* Gifu University */}
              <article>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                  <div>
                    <h3 className="text-base font-semibold text-slate-800">
                      Gifu University
                    </h3>
                    <p className="text-sm font-medium text-slate-600">
                      Summer School Study Abroad
                    </p>
                  </div>
                  <div className="text-sm text-slate-500 sm:text-right shrink-0">
                    <p>Gifu, Japan</p>
                    <p>Jun 2025 – Jul 2025</p>
                  </div>
                </div>
                <ul className="mt-2 text-sm text-slate-600 list-disc list-inside space-y-1">
                  <li>
                    Selected to represent USF in an international program on
                    sustainability and Japanese society, collaborating with peers
                    from Asia, Europe, and North America.
                  </li>
                  <li>
                    Immersed in Japanese business culture through site visits,
                    workshops, and community engagement, building adaptability and
                    cultural awareness.
                  </li>
                  <li>
                    Conducted a comparative analysis of sustainability practices in
                    Japanese businesses, evaluating economic and environmental
                    outcomes.
                  </li>
                </ul>
              </article>

              {/* Kumon */}
              <article>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                  <div>
                    <h3 className="text-base font-semibold text-slate-800">
                      Kumon
                    </h3>
                    <p className="text-sm font-medium text-slate-600">
                      After School Tutor
                    </p>
                  </div>
                  <div className="text-sm text-slate-500 sm:text-right shrink-0">
                    <p>Tampa, FL</p>
                    <p>Jan 2024 – May 2024</p>
                  </div>
                </div>
                <ul className="mt-2 text-sm text-slate-600 list-disc list-inside space-y-1">
                  <li>
                    Tutored middle and high school students in mathematics,
                    strengthening communication and instructional skills through
                    one-on-one and small group support.
                  </li>
                  <li>
                    Gained experience with structured learning systems and reinforced
                    student confidence in foundational math skills.
                  </li>
                </ul>
              </article>

            </div>
          </section>

          <hr className="border-slate-100" />

          {/* ── PROJECTS ──────────────────────────────────────────────── */}
          <section aria-labelledby="projects-heading">
            <h2
              id="projects-heading"
              className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4"
            >
              Projects
            </h2>

            <article>
              <h3 className="text-base font-semibold text-slate-800">
                Accenture Design Thinking Workshop
              </h3>
              <ul className="mt-2 text-sm text-slate-600 list-disc list-inside space-y-1">
                <li>
                  Applied the design thinking framework (problem definition,
                  ideation, prototyping) to evaluate real-world challenges and
                  propose innovative business solutions.
                </li>
                <li>
                  Collaborated in a team-based case exercise using stakeholder
                  mapping, brainstorming, and solution storyboarding.
                </li>
              </ul>
            </article>
          </section>

          <hr className="border-slate-100" />

          {/* ── SKILLS ────────────────────────────────────────────────── */}
          <section aria-labelledby="skills-heading">
            <h2
              id="skills-heading"
              className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4"
            >
              Skills
            </h2>

            <div className="flex flex-wrap gap-2">
              {[
                "SQL",
                "SQL Server",
                "Tableau",
                "Microsoft Excel",
                "Data Analysis",
                "KPI Reporting",
                "Dashboard Development",
                "Design Thinking",
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-slate-100 text-slate-700 text-sm font-medium px-3 py-1 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

        </div>

        {/* ── FOOTER ────────────────────────────────────────────────── */}
        <footer className="bg-slate-50 border-t border-slate-100 px-8 py-4">
          <p className="text-xs text-slate-400 text-center">
            Saimrunal Chappidi · Tampa, FL ·{" "}
            <a
              href="mailto:saimrunal@outlook.com"
              className="hover:text-slate-600 underline underline-offset-2 transition-colors"
            >
              saimrunal@outlook.com
            </a>
          </p>
        </footer>

      </div>
    </main>
  );
}
