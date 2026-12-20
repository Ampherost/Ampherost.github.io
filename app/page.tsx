import Image from "next/image";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Container from "./components/Container";

/* ── Project Data ─────────────────────────────────────────── */
const projects = [
  {
    name: "CodeConquest",
    href: "https://github.com/Ampherost/CodeConquest",
    description:
      "A gamified coding challenge platform that turns learning algorithms into an adventure-style conquest.",
    tech: ["TypeScript", "React", "Node.js"],
  },
  {
    name: "Power Play",
    href: "https://github.com/ramirez-nathan/Power-Play",
    description:
      "An interactive 2D platform fighter game with unique character abilities, dynamic levels, and local multiplayer support.",
    tech: ["C#", "Unity"],
  },
  {
    name: "Cave Crusade",
    href: "https://github.com/ramirez-nathan/CaveCrusade",
    description:
      "A dungeon-crawling adventure game with caves, enemies, and loot systems.",
    tech: ["C++", "SFML", "Google Test"],
  },
  {
    name: "Algorithm Engineering",
    href: "https://github.com/Ampherost/Algorithm-Engineering",
    description:
      "A collection of optimized algorithm implementations and performance benchmarks.",
    tech: ["C++", "Python"],
  },
  {
    name: "AI Projects",
    href: "https://github.com/Ampherost/AI-Projects",
    description:
      "Various AI/ML projects including search algorithms, neural networks, and intelligent agents.",
    tech: ["Python", "TensorFlow"],
  },
];

/* ── Badge Color Mapping ──────────────────────────────────── */
const badgeStyles: Record<string, string> = {
  languages: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300",
  frameworks:
    "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300",
  tools: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  devskills:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  management:
    "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
  certs: "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300",
  coreClasses:
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300",
  techElectives:
    "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/40 dark:text-fuchsia-300",
};

function BadgeGroup({
  label,
  items,
  style,
}: {
  label: string;
  items: string[];
  style: string;
}) {
  return (
    <div>
      <h3 className="text-base font-semibold mb-2 text-zinc-700 dark:text-zinc-300">
        {label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className={`px-3 py-1 rounded-full text-sm font-medium ${style}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
      <Header />

      <main className="flex-grow">
        {/* ── Hero Section ─────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white">
          {/* Subtle grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative container mx-auto px-8 py-16 md:py-24 max-w-4xl">
            <p className="text-sm uppercase tracking-[0.25em] text-zinc-400 mb-4 font-medium">
              Software Engineer &middot; CS Graduate &middot; MS Student
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent">
                Russell Ly
              </span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 max-w-2xl leading-relaxed mb-10">
              Software Engineer at L3Harris Technologies building embedded
              systems for defense applications, and pursuing a Master&apos;s in
              Computer Engineering at Georgia Tech. Focused on real-time
              systems, firmware, and mission-critical software where reliability
              and precision are non-negotiable.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-sky-500/30"
              >
                View Projects
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3 rounded-lg border border-zinc-600 hover:border-sky-500/60 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-200"
              >
                Get in Touch
              </a>
              <a
                href="https://github.com/Ampherost"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-zinc-600 hover:border-sky-500/60 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-200"
              >
                GitHub
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
              </a>
            </div>
          </div>
        </section>


        {/* ── About Me ────────────────────────────────────── */}
        <section id="about" className="px-8 py-12 max-w-5xl mx-auto">
          <Container title="About Me">
            <div className="space-y-4 text-base leading-relaxed">
              <p>
                I am a Software Engineer at L3Harris Technologies working on
                embedded systems and firmware for defense applications, and a CS
                graduate from UC Riverside currently pursuing a Master&apos;s in
                Computer Engineering at Georgia Tech. I am passionate about
                writing correct, performant code in environments where the cost
                of failure is high.
              </p>
              <p>
                My work spans real-time systems, low-level C/C++ firmware,
                hardware bring-up, and safety-critical software development. I
                am drawn to problems at the intersection of hardware and
                software, where engineering rigor and deep systems knowledge
                directly determine mission outcomes.
              </p>
              <p>
                Outside of coding, I enjoy building PCs, playing chess, hiking,
                practicing marksmanship, and tracking my personal finances,
                which keep me analytical, grounded, and sharpen my critical
                thinking.
              </p>
            </div>
          </Container>
        </section>


        {/* ── Education ───────────────────────────────── */}
        <section id="education" className="px-8 py-12 max-w-5xl mx-auto">
          <Container title="Education">
            <div className="space-y-6">
              {/* Georgia Tech */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                <div className="flex items-center gap-4">
                  <Image
                    src="/assets/GTLogo.png"
                    alt="Georgia Tech logo"
                    width={48}
                    height={48}
                    className="object-contain flex-shrink-0"
                  />
                  <div>
                    <h3 className="text-base font-bold">
                      M.S. Computer Engineering
                    </h3>
                    <p className="text-sm text-sky-600 dark:text-sky-400 font-medium">
                      Georgia Institute of Technology, School of Electrical and Computer Engineering
                    </p>
                  </div>
                </div>
                <span className="text-sm text-zinc-500 dark:text-zinc-400 font-medium whitespace-nowrap">
                  Expected 2028
                </span>
              </div>

              {/* UC Riverside */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                <div className="flex items-center gap-4">
                  <Image
                    src="/assets/UCRLogo.png"
                    alt="UC Riverside logo"
                    width={48}
                    height={48}
                    className="object-contain flex-shrink-0"
                  />
                  <div>
                    <h3 className="text-base font-bold">B.S. Computer Science</h3>
                    <p className="text-sm text-sky-600 dark:text-sky-400 font-medium">
                      University of California, Riverside
                    </p>
                  </div>
                </div>
                <span className="text-sm text-zinc-500 dark:text-zinc-400 font-medium whitespace-nowrap">
                  Graduated 2026
                </span>
              </div>
            </div>
          </Container>
        </section>

        {/* ── Experience ────────────────────────────────── */}
        <section id="experience" className="px-8 py-12 max-w-5xl mx-auto">
          <Container title="Experience">
            <div className="relative pl-8">
              {/* Timeline line */}
              <div className="absolute left-2 top-2 bottom-0 w-0.5 bg-sky-500/30 dark:bg-sky-400/20" />

              {/* ── L3Harris ── */}
              <div className="relative pb-10">
                {/* Timeline dot */}
                <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-sky-500 border-2 border-white dark:border-zinc-900" />

                {/* Role header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                  <h3 className="text-lg font-bold">Software Engineer</h3>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                    Sep 2026 &ndash; Present
                  </span>
                </div>
                <p className="text-base font-medium text-sky-600 dark:text-sky-400 mb-4">
                  L3Harris Technologies
                </p>

                {/* Accomplishments */}
                <ul className="space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Developed and maintained{" "}
                      <strong>bare-metal firmware</strong> for mission-critical
                      embedded systems in <strong>C/C++</strong>, targeting
                      resource-constrained ARM Cortex-M processors used in
                      avionics and communications hardware.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Optimized real-time signal processing routines, reducing
                      latency by <strong>35%</strong> and meeting hard{" "}
                      <strong>RTOS</strong> timing deadlines across concurrent
                      task workloads on a FreeRTOS-based architecture.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Implemented and validated low-level{" "}
                      <strong>hardware abstraction layer (HAL)</strong> drivers
                      for SPI, UART, and I2C peripherals, enabling seamless
                      hardware bring-up and cutting integration time by{" "}
                      <strong>25%</strong> across new board revisions.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Authored and executed{" "}
                      <strong>hardware-in-the-loop (HIL)</strong> test plans in
                      compliance with <strong>DO-178C</strong> software
                      assurance standards, achieving{" "}
                      <strong>100% requirements coverage</strong> for a
                      safety-critical subsystem ahead of program milestone review.
                    </span>
                  </li>
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {["C", "C++", "FreeRTOS", "ARM Cortex-M", "HAL", "HIL Testing", "DO-178C"].map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* ── Handshake AI ── */}
              <div className="relative pb-10">
                {/* Timeline dot */}
                <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-sky-500 border-2 border-white dark:border-zinc-900" />

                {/* Role header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                  <h3 className="text-lg font-bold">
                    AI Software Engineer
                  </h3>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                    May 2026 &ndash; Present
                  </span>
                </div>
                <p className="text-base font-medium text-sky-600 dark:text-sky-400 mb-4">
                  Handshake AI &middot; Remote
                </p>

                {/* Accomplishments */}
                <ul className="space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Authored reference implementations and{" "}
                      <strong>golden solutions</strong> for{" "}
                      <strong>100+</strong> software engineering tasks drawn
                      from real-world GitHub pull requests, achieving a{" "}
                      <strong>95%</strong> acceptance rate across complex,
                      industry-grade codebases.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Designed automated test suites that fail without the
                      target solution and pass with it, improving evaluation
                      reliability by <strong>30%</strong> and creating
                      reproducible benchmarks used to grade state-of-the-art AI
                      models.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Analyzed and refined solutions to non-trivial engineering
                      problems where current frontier models struggle, reducing
                      invalid or ambiguous task submissions by{" "}
                      <strong>25%</strong> through language-idiomatic best
                      practices and production code standards.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Contributed to the evaluation pipeline shaping how
                      next-generation coding models are benchmarked, increasing
                      grading throughput by <strong>40%</strong> with work
                      directly informing model training and performance
                      measurement.
                    </span>
                  </li>
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {[
                    "Python",
                    "TypeScript",
                    "Git",
                    "Automated Testing",
                    "Code Review",
                  ].map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* ── ACM ── */}
              <div className="relative pb-2">
                {/* Timeline dot */}
                <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-sky-500 border-2 border-white dark:border-zinc-900" />

                {/* Role header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                  <h3 className="text-lg font-bold">Software Engineer</h3>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                    Dec 2024 &ndash; Jan 2026
                  </span>
                </div>
                <p className="text-base font-medium text-sky-600 dark:text-sky-400 mb-4">
                  ACM &middot; Web Development Club &middot; Riverside, CA
                </p>

                {/* Accomplishments */}
                <ul className="space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Developed and maintained responsive web applications using{" "}
                      <strong>Next.js</strong> and <strong>Tailwind CSS</strong>
                      , utilizing a modular and scalable architecture to
                      streamline development processes.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Boosted user engagement by <strong>45%</strong> through
                      the implementation of user-friendly interfaces and
                      accessible designs across desktop and mobile platforms.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Reduced code review time by <strong>20%</strong> by
                      integrating Prettier and ESLint, ensuring consistent and
                      high-quality code.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Enhanced SEO rankings and reduced page load times by{" "}
                      <strong>40%</strong> through server-side rendering and
                      static site generation in Next.js.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>
                      Collaborated with a team of <strong>11 developers</strong>{" "}
                      to design and implement reusable UI components using
                      Tailwind CSS, accelerating development timelines by{" "}
                      <strong>30%</strong> and ensuring design consistency
                      across projects.
                    </span>
                  </li>
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {[
                    "Next.js",
                    "Tailwind CSS",
                    "ESLint",
                    "Prettier",
                    "SSR/SSG",
                  ].map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>


        {/* ── Relevant Coursework ─────────────────────────── */}
        <section
          id="relevant-coursework"
          className="px-8 py-12 max-w-5xl mx-auto"
        >
          <Container title="Relevant Coursework">
            <div className="space-y-6">
              <BadgeGroup
                label="Core Classes"
                items={[
                  "Data Structures & Algorithms",
                  "Software Construction",
                  "Discrete Structures",
                  "Computer Architecture",
                  "Operating Systems",
                  "Formal Languages & Automata",
                  "Compilers",
                  "Logic Design",
                ]}
                style={badgeStyles.coreClasses}
              />
              <BadgeGroup
                label="Technical Electives"
                items={[
                  "Algorithm Engineering",
                  "Software Engineering",
                  "Unix Systems Administration",
                  "Senior Design Project",
                  "Database Management Systems",
                  "Computing Entrepreneurship",
                  "Artificial Intelligence",
                  "Software Testing",
                ]}
                style={badgeStyles.techElectives}
              />
            </div>
          </Container>
        </section>

        {/* ── Skills ──────────────────────────────────────── */}
        <section id="skills" className="px-8 py-12 max-w-5xl mx-auto">
          <Container title="Skills">
            <div className="space-y-6">
              <BadgeGroup
                label="Programming Languages"
                items={[
                  "C++",
                  "C",
                  "C#",
                  "Python",
                  "Java",
                  "Rust",
                  "JavaScript",
                  "TypeScript",
                  "HTML",
                  "CSS",
                ]}
                style={badgeStyles.languages}
              />
              <BadgeGroup
                label="Frameworks & Libraries"
                items={[
                  "React",
                  "Next.js",
                  "Tailwind CSS",
                  "Node.js",
                  "Supabase",
                  "Express",
                  "Django",
                  ".NET",
                ]}
                style={badgeStyles.frameworks}
              />
              <BadgeGroup
                label="Tools"
                items={[
                  "Git",
                  "GitHub",
                  "Google Test",
                  "Pytest",
                  "Jest",
                  "React Testing Library",
                  "Travis CI",
                  "CMake/Make",
                  "gcov/lcov",
                  "Docker",
                ]}
                style={badgeStyles.tools}
              />
              <BadgeGroup
                label="Development Skills"
                items={[
                  "Test-driven Development",
                  "Unit & Integration Testing",
                  "CI/CD Deployment",
                  "SOLID Principles",
                  "Design Patterns",
                  "Agile Practices",
                  "Version Control Workflows",
                ]}
                style={badgeStyles.devskills}
              />
              <BadgeGroup
                label="Management"
                items={["Scrum", "Kanban", "GitHub Projects", "Jira"]}
                style={badgeStyles.management}
              />
              <BadgeGroup
                label="Certifications"
                items={[
                  "Google Cloud",
                  "Agile",
                  "Docker",
                  "Kubernetes",
                  "FinOps",
                ]}
                style={badgeStyles.certs}
              />
            </div>
          </Container>
        </section>

        {/* ── Projects ────────────────────────────────────── */}
        <section id="projects" className="px-8 py-12 max-w-5xl mx-auto">
          <Container title="Projects">
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <a
                  key={project.name}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold group-hover:text-sky-500 transition-colors duration-200">
                      {project.name}
                    </h3>
                    <span className="text-zinc-400 group-hover:text-sky-500 transition-colors text-sm">
                      {"\u2197"}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </Container>
        </section>

        {/* ── Contact ─────────────────────────────────────── */}
        <section id="contact" className="px-8 py-12 max-w-5xl mx-auto">
          <Container title="Contact">
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
              Open to opportunities and collaborations — feel free to reach out.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {/* Email */}
              <a
                href="mailto:russell.g.ly@gmail.com"
                className="group flex items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-md hover:shadow-sky-500/5 transition-all duration-200"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-0.5">Email</p>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200 group-hover:text-sky-500 transition-colors truncate">
                    russell.g.ly@gmail.com
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/Ampherost"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-md hover:shadow-sky-500/5 transition-all duration-200"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-700/50 text-zinc-700 dark:text-zinc-300 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-0.5">GitHub</p>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200 group-hover:text-sky-500 transition-colors">
                    github.com/Ampherost
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/russell-ly-51a5701b6/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-md hover:shadow-sky-500/5 transition-all duration-200"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-0.5">LinkedIn</p>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200 group-hover:text-sky-500 transition-colors">
                    linkedin.com/in/russell-ly
                  </p>
                </div>
              </a>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
