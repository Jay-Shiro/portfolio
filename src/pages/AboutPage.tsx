import Footer from "../components/Footer";
import MaterialIcon from "../components/ui";
import Navbar from "../components/Navbar";
import Reveal from "../components/Reveal";

const experiences = [
  {
    date: "Nov 2024 — Jul 2025",
    title: "Flutter Developer",
    company: "MICO",
    description:
      "Leading frontend mobile development using Flutter, implementing complex UI patterns and ensuring cross-platform consistency for a high-traffic social ecosystem.",
    align: "left" as const,
  },
  {
    date: "2025",
    title: "Lead Developer",
    company: "Farcaster Analytics Tool",
    description:
      "Engineered a robust analytics suite for the Farcaster protocol, utilizing Flutter for the visualization layer and complex Dart logic for data parsing.",
    align: "right" as const,
  },
  {
    date: "2024",
    title: "Mobile Engineer",
    company: "Clean Architecture Todo App",
    description:
      "A showcase project demonstrating rigorous adherence to Clean Architecture principles, Dagger/Hilt equivalent DI in Flutter, and TDD practices.",
    align: "left" as const,
  },
];

function TimelineCard({
  title,
  company,
  description,
}: {
  title: string;
  company: string;
  description: string;
}) {
  return (
    <div className="hover-lift rounded-lg border border-stroke-subtle bg-white p-8 shadow-sm">
      <h3 className="mb-2 font-headline-sm text-headline-sm">{title}</h3>
      <p className="mb-4 font-label-caps text-label-caps text-secondary">
        {company}
      </p>
      <p className="font-body-md text-body-md text-on-surface-variant">
        {description}
      </p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden bg-background font-body-md text-on-background">
      <Navbar active="about" />

      <main className="mt-16">
        <section
          id="home"
          className="relative flex min-h-[70vh] md:min-h-[80vh] flex-col items-center justify-center overflow-hidden px-margin-mobile py-12 md:py-20 md:px-margin-desktop"
        >
          <div className="mx-auto grid max-w-container-max w-full grid-cols-1 items-center gap-8 md:gap-12 md:grid-cols-12">
            <Reveal
              initiallyActive
              className="order-2 text-center md:order-1 md:col-span-7 md:text-left"
            >
              <h1 className="mb-4 md:mb-6 font-display-lg-mobile text-display-lg-mobile leading-tight text-3xl sm:text-4xl md:text-display-lg md:leading-[90px]">
                <span className="text-secondary">Flutter Developer</span> based
                in Nigeria.
              </h1>
              <p className="mx-auto mb-8 md:mb-10 max-w-2xl font-body-lg text-body-lg text-on-surface-variant text-sm sm:text-base md:mx-0">
                Crafting high-performance cross-platform experiences with a focus
                on Clean Architecture and scalable engineering. Specialized in
                Dart, Firebase, and architectural integrity.
              </p>
              <div className="flex flex-wrap justify-center gap-3 md:gap-4 md:justify-start">
                <div className="flex items-center gap-2 rounded-full bg-surface-container px-3 py-2 text-xs sm:text-sm md:px-4 md:py-2">
                  <MaterialIcon name="location_on" className="text-body-md text-primary text-sm" />
                  <span className="font-label-caps text-label-caps">
                    Lagos, Nigeria
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-surface-container px-3 py-2 text-xs sm:text-sm md:px-4 md:py-2">
                  <MaterialIcon name="verified" className="text-body-md text-primary text-sm" />
                  <span className="font-label-caps text-label-caps">
                    Google Certified
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal
              initiallyActive
              className="order-1 flex justify-center md:order-2 md:col-span-5"
            >
              <div className="group relative w-full sm:w-2/3 md:w-auto">
                <div className="absolute -inset-4 scale-105 rounded-full bg-secondary/5 transition-transform duration-700 group-hover:scale-110" />
                <img
                  alt="Olutayo J. Ajayi"
                  className="relative max-w-full md:max-w-[500px] rounded-2xl shadow-2xl transition-all duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhHIbdsk5-bVUhym5wGUUrPajlPgJHnO3JCy7qzwzenNt2wuaVX8W3QltF0ziDts_yLs1UVpB5rhgA1aB2eh4cX_bdDjcCaK79t0BMfq-8fL7Jl423lQ4qmLBEbsMA1VgyE_jh1O1orm-iQ_DLn4VTutHvWT6857dq58h2Pimck_4pgNGCEHG8-42owvQE78f9YcOKAgdiYA3IP7qX1f5fRcBUXG-5p85aGupj3UeJqhMD5W_HCxJbx9DL8rUzZsNbk0xVhLd1sfYkUGI"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="about"
          className="bg-surface-container-lowest px-margin-mobile py-12 md:py-section-gap md:px-margin-desktop"
        >
          <div className="mx-auto max-w-4xl w-full">
            <Reveal initiallyActive className="mb-12 md:mb-20 text-center">
              <span className="mb-3 md:mb-4 block font-label-caps text-label-caps text-secondary text-xs sm:text-sm">
                EXPERIENCE
              </span>
              <h2 className="font-headline-md text-headline-md text-2xl sm:text-3xl md:text-4xl">
                Professional Trajectory
              </h2>
            </Reveal>

            <div className="relative space-y-8 md:space-y-20">
              <div className="hidden md:block absolute left-1/2 top-12 h-[calc(100%-3rem)] w-px -translate-x-1/2 bg-stroke-subtle" />
              {experiences.map((item) => (
                <Reveal
                  key={item.title}
                  initiallyActive
                  className="relative w-full"
                >
                  <div className="space-y-3 md:space-y-0">
                    <div className="md:hidden">
                      <span className="font-label-caps text-label-caps text-on-surface-variant text-xs sm:text-sm block mb-3">
                        {item.date}
                      </span>
                      <TimelineCard
                        title={item.title}
                        company={item.company}
                        description={item.description}
                      />
                    </div>
                    <div className="hidden md:grid md:grid-cols-12 md:items-center md:gap-8">
                      {item.align === "left" ? (
                        <>
                          <div className="md:col-span-5 text-right">
                            <span className="font-label-caps text-label-caps text-on-surface-variant">
                              {item.date}
                            </span>
                          </div>
                          <div className="md:col-span-2 flex justify-center">
                            <div className="h-4 w-4 rounded-full border-4 border-background bg-primary" />
                          </div>
                          <div className="md:col-span-5">
                            <TimelineCard
                              title={item.title}
                              company={item.company}
                              description={item.description}
                            />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="md:col-span-5">
                            <TimelineCard
                              title={item.title}
                              company={item.company}
                              description={item.description}
                            />
                          </div>
                          <div className="md:col-span-2 flex justify-center">
                            <div className="h-4 w-4 rounded-full border-4 border-background bg-primary" />
                          </div>
                          <div className="md:col-span-5 text-left">
                            <span className="font-label-caps text-label-caps text-on-surface-variant">
                              {item.date}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface px-margin-mobile py-12 md:py-section-gap md:px-margin-desktop">
          <div className="mx-auto max-w-container-max w-full">
            <Reveal initiallyActive className="mb-12 md:mb-20">
              <span className="mb-3 md:mb-4 block font-label-caps text-label-caps text-secondary text-xs sm:text-sm">
                TECH STACK
              </span>
              <h2 className="font-headline-md text-headline-md text-2xl sm:text-3xl md:text-4xl">
                Core Competencies
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:gap-8 md:grid-cols-4 md:grid-rows-2">
              <Reveal
                initiallyActive
                className="flex flex-col justify-between rounded-lg bg-primary p-6 sm:p-8 md:p-12 text-on-primary transition-transform duration-500 hover:scale-[1.02] md:col-span-2 md:row-span-2"
              >
                <div>
                  <div className="mb-6 md:mb-8 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-xl bg-white/10">
                    <MaterialIcon name="terminal" className="text-3xl sm:text-4xl" />
                  </div>
                  <h3 className="mb-3 md:mb-4 font-headline-md text-headline-md text-lg sm:text-xl md:text-2xl">
                    Flutter &amp; Dart
                  </h3>
                </div>
                <p className="font-body-lg text-body-lg text-white/70 text-sm sm:text-base">
                  Building complex, natively compiled applications for mobile,
                  web, and desktop from a single codebase with seamless 60fps
                  performance.
                </p>
              </Reveal>

              <Reveal
                initiallyActive
                className="hover-lift rounded-lg border border-stroke-subtle bg-white p-6 sm:p-8 md:p-10 shadow-sm md:col-span-2"
              >
                <div className="mb-4 md:mb-6 flex items-center gap-3 md:gap-4">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-secondary/10">
                    <MaterialIcon name="account_tree" className="text-secondary text-sm sm:text-base" />
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-base sm:text-lg md:text-xl">
                    Clean Architecture
                  </h3>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm sm:text-base">
                  Decoupling business logic from frameworks and UI to ensure
                  testability and long-term maintainability.
                </p>
              </Reveal>

              <Reveal
                initiallyActive
                className="hover-lift rounded-lg border border-stroke-subtle bg-white p-6 sm:p-8 md:p-10 shadow-sm"
              >
                <MaterialIcon name="api" className="mb-3 md:mb-4 text-secondary text-sm sm:text-base" />
                <h4 className="mb-2 font-label-caps text-label-caps text-xs sm:text-sm">
                  RESTful APIs
                </h4>
                <p className="font-label-sm text-label-sm text-on-surface-variant text-xs">
                  Efficient networking and JSON parsing.
                </p>
              </Reveal>

              <Reveal
                initiallyActive
                className="hover-lift rounded-lg border border-stroke-subtle bg-white p-6 sm:p-8 md:p-10 shadow-sm"
              >
                <MaterialIcon name="cloud" className="mb-3 md:mb-4 text-secondary text-sm sm:text-base" />
                <h4 className="mb-2 font-label-caps text-label-caps text-xs sm:text-sm">
                  Firebase
                </h4>
                <p className="font-label-sm text-label-sm text-on-surface-variant text-xs">
                  Real-time DB, Auth, and Cloud Functions.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-primary px-margin-mobile py-12 md:py-section-gap text-on-primary md:px-margin-desktop">
          <div className="mx-auto grid max-w-container-max w-full grid-cols-1 items-center gap-12 md:gap-20 lg:grid-cols-2">
            <Reveal initiallyActive>
              <span className="mb-3 md:mb-4 block font-label-caps text-label-caps text-white/60 text-xs sm:text-sm">
                BACKGROUND
              </span>
              <h2 className="mb-6 md:mb-8 font-display-lg-mobile text-display-lg-mobile text-2xl sm:text-3xl md:text-display-lg md:leading-[90px]">
                Academic &amp; Certified Expertise
              </h2>
              <div className="space-y-6 md:space-y-8">
                <div className="flex gap-4 md:gap-6">
                  <MaterialIcon name="school" className="text-3xl sm:text-4xl text-secondary shrink-0" />
                  <div>
                    <h3 className="mb-2 font-headline-sm text-headline-sm text-base sm:text-lg md:text-xl">
                      Bsc in Computer Science
                    </h3>
                    <p className="text-white/70 text-sm sm:text-base">
                      Solid foundation in algorithms, data structures, and
                      software engineering principles.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 md:gap-6">
                  <MaterialIcon
                    name="workspace_premium"
                    className="text-3xl sm:text-4xl text-secondary shrink-0"
                  />
                  <div>
                    <h3 className="mb-2 font-headline-sm text-headline-sm text-base sm:text-lg md:text-xl">
                      Google Certified Flutter Dev
                    </h3>
                    <p className="text-white/70 text-sm sm:text-base">
                      Validated expertise in modern app development practices by
                      industry leaders.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 md:gap-4">
              <Reveal
                initiallyActive
                className="flex aspect-square flex-col items-center justify-center rounded-lg border border-white/10 bg-white/5 p-4 sm:p-6 transition-colors hover:bg-white/10"
              >
                <span className="mb-2 block font-display-lg text-display-lg text-2xl sm:text-3xl">
                  5+
                </span>
                <span className="font-label-caps text-label-caps text-xs sm:text-sm text-center">Years Dev</span>
              </Reveal>
              <Reveal
                initiallyActive
                className="flex aspect-square flex-col items-center justify-center rounded-lg border border-white/10 bg-white/5 p-4 sm:p-6 transition-colors hover:bg-white/10"
              >
                <span className="mb-2 block font-display-lg text-display-lg text-2xl sm:text-3xl">
                  20+
                </span>
                <span className="font-label-caps text-label-caps text-xs sm:text-sm text-center">
                  Apps Shipped
                </span>
              </Reveal>
              <Reveal
                initiallyActive
                className="col-span-2 rounded-lg bg-secondary p-6 sm:p-8"
              >
                <p className="mb-3 md:mb-4 font-headline-sm text-headline-sm italic text-sm sm:text-base">
                  &ldquo;Building the future, one widget at a time.&rdquo;
                </p>
                <span className="font-label-caps text-label-caps text-white/80 text-xs sm:text-sm">
                  — AJAYI&apos;S PHILOSOPHY
                </span>
              </Reveal>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="px-margin-mobile py-12 md:py-section-gap text-center md:px-margin-desktop"
        >
          <Reveal initiallyActive className="mx-auto max-w-2xl w-full">
            <h2 className="mb-6 md:mb-8 font-display-lg-mobile text-display-lg-mobile text-3xl sm:text-4xl md:text-display-lg md:leading-[90px]">
              Let&apos;s build something remarkable.
            </h2>
            <p className="mb-8 md:mb-12 font-body-lg text-body-lg text-on-surface-variant text-sm sm:text-base">
              Currently open to senior-level roles and high-impact freelance
              partnerships.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:gap-6 md:flex-row">
              <a
                href="/contact"
                className="rounded-lg bg-primary px-8 py-3 sm:px-10 sm:py-5 font-label-caps text-label-caps text-xs sm:text-sm text-on-primary transition-all hover:bg-secondary"
              >
                Get In Touch
              </a>
              <a
                href="/Olutayo_Ajayi_Flutter_Dev_Resume.pdf"
                download
                className="rounded-lg border border-primary px-8 py-3 sm:px-10 sm:py-5 font-label-caps text-label-caps text-xs sm:text-sm text-primary transition-all hover:bg-primary hover:text-on-primary"
              >
                Download Resume
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
