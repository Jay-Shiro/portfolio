import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import MaterialIcon from "../components/ui";
import Navbar from "../components/Navbar";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "10+", label: "Completed Projects" },
  { value: "98%", label: "Code Quality" },
];

export default function HomePage() {
  return (
    <div className="bg-background text-on-surface antialiased selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <Navbar active="home" />

      <header
        id="home"
        className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-margin-mobile md:pt-24 md:px-margin-desktop overflow-hidden"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAeEwAU5ggHQJbSY9ghrtt20h6S1fxyz3Jh8NBLUP5x2ZfnGCdH5VjYSFXZkBISiJe7ZfQXMoHgczASGpz7uV0cn5lgfgzTACnwyPEzrgRmA8szI-Q2IocQyueCb1W9qt71Du2AVU40BjJ4sBgrBsCuJpLb9-bwTLjW4WkOvH9xwO5ZwvjVoao921zrenNneE7tgizsLihtPtWvF7_KObU0yRvrh8GXrh-Y3u9g4sd156k2y9bbJQ_WtbIs1kMomujbqTMec2ZUdQ-xt0"
            alt="Modern tech innovator hero image"
            className="w-full h-full object-cover opacity-30 md:opacity-40 lg:opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/50 to-background" />
        </div>

        <div
          className="relative z-10 max-w-4xl w-full animate-reveal space-y-4 text-center px-4 sm:space-y-6 md:space-y-unit md:px-0"
          style={{ animationDelay: "0.1s" }}
        >
          <p className="font-label-caps text-label-caps tracking-[0.2em] text-secondary text-xs sm:text-sm md:mb-6">
            SOFTWARE &amp; DATA SPECIALIST
          </p>
          <h1 className="font-display-lg text-display-lg-mobile leading-tight text-primary text-4xl sm:text-5xl md:text-display-lg md:leading-[90px]">
            Olutayo J. Ajayi
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-body-lg text-body-lg text-on-surface-variant text-sm sm:text-base md:mt-8">
            Flutter Developer &amp; Data Analyst. Building scalable cross-platform
            apps and data-driven solutions with architectural precision.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:gap-4 md:mt-12">
            <Link
              to="/projects"
              className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 sm:px-10 sm:py-4 font-label-caps text-label-caps text-on-primary transition-all duration-300 hover:bg-secondary text-xs sm:text-sm md:w-auto"
            >
              View Projects
              <MaterialIcon
                name="arrow_forward"
                className="text-[16px] sm:text-[18px] transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto rounded-lg border border-stroke-subtle px-8 py-3 sm:px-10 sm:py-4 font-label-caps text-label-caps transition-all duration-300 hover:bg-surface-container text-xs sm:text-sm"
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-40 md:bottom-10">
          <MaterialIcon name="expand_more" className="text-[28px] sm:text-[32px] text-primary" />
        </div>
      </header>

      <section className="border-y border-stroke-subtle bg-surface px-margin-mobile py-12 md:py-section-gap md:px-margin-desktop">
        <div className="mx-auto grid max-w-container-max grid-cols-1 gap-8 md:grid-cols-3 md:gap-gutter">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="animate-reveal flex flex-col items-center space-y-2 text-center"
              style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            >
              <span className="font-display-lg text-[48px] sm:text-[56px] md:text-[64px] text-primary">
                {stat.value}
              </span>
              <span className="font-label-caps text-label-caps text-on-surface-variant text-xs sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-margin-mobile py-12 md:py-section-gap md:px-margin-desktop">
        <div className="mx-auto max-w-container-max">
          <div className="animate-reveal mb-12 flex flex-col items-center justify-center gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="text-center md:text-left">
              <p className="mb-2 font-label-caps text-label-caps text-secondary text-xs sm:text-sm">
                PORTFOLIO PIECE
              </p>
              <h2 className="font-headline-md text-headline-md text-primary text-2xl sm:text-3xl md:text-4xl">
                Featured Work
              </h2>
            </div>
            <div className="mx-gutter mb-4 hidden h-px flex-grow bg-stroke-subtle md:block" />
            <a
              href="/projects"
              className="font-label-caps text-label-caps text-primary underline decoration-secondary/30 decoration-2 underline-offset-8 transition-colors hover:text-secondary text-xs sm:text-sm whitespace-nowrap"
            >
              Explore All Projects
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:gap-gutter md:grid-cols-12">
            <div className="group animate-reveal overflow-hidden rounded-xl bg-surface-container-lowest shadow-[0_40px_80px_rgba(0,0,0,0.04)] md:col-span-8">
              <div className="grid h-full grid-cols-1 lg:grid-cols-2">
                <div className="flex flex-col justify-between p-6 sm:p-8 md:p-12">
                  <div className="space-y-4 sm:space-y-6">
                    <span className="rounded-full border border-secondary/10 bg-secondary/5 px-3 py-1 font-label-caps text-[10px] tracking-widest text-secondary inline-block">
                      MOBILE APP
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-primary text-lg sm:text-xl md:text-2xl">
                      Mico Delivery App
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant text-sm sm:text-base">
                      A robust, real-time logistics solution built with Flutter
                      and Firebase. Optimizing last-mile delivery with predictive
                      routing and data-driven analytics.
                    </p>
                  </div>
                  <div className="mt-6 md:mt-8 flex flex-wrap gap-3">
                    {["FLUTTER", "DART", "FIREBASE"].map((tag) => (
                      <span
                        key={tag}
                        className="border border-stroke-subtle px-2 py-1 font-label-caps text-[9px] sm:text-[10px] text-on-surface-variant"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="relative min-h-[300px] sm:min-h-[400px] overflow-hidden bg-secondary-container/5">
                  <img
                    alt="Mico Delivery App Mockup"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbbxNisY6JOHDZx1DAAU5SymeEG_ZDCMYHwwhUAGHrLL_X7QBJdFa3ymqYLlgDk9XcITbK3l5uX_cOziDLEspzDJmkswh3fS6Kv5E_MSdC0nWwpk6nT3YQqsgeybj0Q9TQSipmp2k5iO5GPKJzY1cv0TGozMF0KM2yRy4JbkILGnKPbUpT5BU-CH8jO4-ZC7Y8Ze9RflSAd40GvTQCuZ32bi_nOAzsnQ6_pZTiKAsLkvnGIMGL2DS3XVc8J27R0JLfbZkRdOLRgKS2"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 md:gap-gutter md:col-span-4">
              <div
                className="animate-reveal flex h-full flex-col justify-center space-y-4 sm:space-y-6 rounded-xl bg-primary p-6 sm:p-8 md:p-12 text-on-primary shadow-xl"
                style={{ animationDelay: "0.2s" }}
              >
                <MaterialIcon name="analytics" className="text-[40px] sm:text-[48px] text-secondary" />
                <h3 className="font-headline-sm text-headline-sm text-lg sm:text-xl md:text-2xl">Data Analyst</h3>
                <p className="font-body-md text-body-md text-on-primary-container text-sm sm:text-base">
                  Turning raw data into actionable insights using Python, SQL,
                  and PowerBI.
                </p>
              </div>
              <div
                className="group animate-reveal flex h-full cursor-pointer flex-col justify-center space-y-4 sm:space-y-6 rounded-xl bg-surface-container-high p-6 sm:p-8 md:p-12"
                style={{ animationDelay: "0.3s" }}
              >
                <h3 className="font-headline-sm text-headline-sm text-primary text-lg sm:text-xl md:text-2xl">
                  Tech Stack
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {["Python", "TensorFlow", "Tableau", "REST APIs"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="font-label-caps text-label-caps text-on-surface-variant transition-colors group-hover:text-primary text-xs sm:text-sm"
                      >
                        {tech}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-lowest px-margin-mobile py-12 md:py-section-gap md:px-margin-desktop">
        <div className="mx-auto grid max-w-container-max grid-cols-1 items-center gap-12 lg:gap-32 lg:grid-cols-2">
          <div className="animate-reveal">
            <p className="mb-3 md:mb-4 font-label-caps text-label-caps text-secondary text-xs sm:text-sm">
              MY PHILOSOPHY
            </p>
            <h2 className="mb-6 md:mb-8 font-display-lg text-headline-md leading-tight text-primary text-2xl sm:text-3xl md:text-[56px] md:leading-[64px]">
              Architecting Digital Experiences Through Data.
            </h2>
            <div className="space-y-6 md:space-y-8">
              {[
                {
                  icon: "architecture",
                  title: "Structural Integrity",
                  text: "Code that isn't just functional, but maintainable and scalable for long-term growth.",
                },
                {
                  icon: "monitoring",
                  title: "User-Centric Analytics",
                  text: "Every design decision is backed by behavioral data and market research.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 sm:gap-6">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-primary">
                    <MaterialIcon name={item.icon} className="text-primary text-sm sm:text-base" />
                  </div>
                  <div>
                    <h4 className="mb-2 font-headline-sm text-[18px] sm:text-[20px] text-primary">
                      {item.title}
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant text-sm sm:text-base">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="animate-reveal relative aspect-square h-full overflow-hidden rounded-2xl lg:aspect-auto"
            style={{ animationDelay: "0.2s" }}
          >
            <img
              className="h-full w-full object-cover"
              alt="Minimalist workspace with laptop and technical sketches"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrXR69VdyK4F8iCE4G4_W3ss4Wb7EC8Z79lNEO3yy66vdwntn-tgRCIyw-jzr-Ospo-oM6RpSuKPSc5kkl9qmEMl17X2BBGwqsPSAbU0sYpQzK-11QqgcoX4s99y3dDepd3BTnTB5lh1k3rQUViih9IEj-qJXysCvS-kgNS1KDhECx85AS80qoqtAXA70NvNQlyc1Oxklf21pDMoFtFcR9fVx5ZIMsnpH_BhOqabASna6vJ-BM9E9dV_CT_dWZ6qTGJHojHg_6rvjR"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
          </div>
        </div>
      </section>

      <Footer variant="home" />
    </div>
  );
}
