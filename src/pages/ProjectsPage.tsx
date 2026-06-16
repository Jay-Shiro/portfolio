import { useState } from "react";
import Footer from "../components/Footer";
import MaterialIcon from "../components/ui";
import Navbar from "../components/Navbar";

type Category = "all" | "mobile" | "data" | "ai";

type Project = {
  id: string;
  category: Exclude<Category, "all">;
  title: string;
  badge: string;
  badgeClass: string;
  description: string;
  icons: string[];
  hoverLabel: string;
  hoverIcon: string;
  visual: "image" | "data" | "ai" | "recipe";
  image?: string;
};

const filters: { id: Category; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "mobile", label: "Mobile / Flutter" },
  { id: "data", label: "Data Analytics" },
  { id: "ai", label: "AI Integration" },
];

const mobileLabels: Record<Category, string> = {
  all: "All",
  mobile: "Mobile",
  data: "Data",
  ai: "AI",
};

const projects: Project[] = [
  {
    id: "mico",
    category: "mobile",
    title: "Mico Delivery App",
    badge: "Flutter + Paystack",
    badgeClass:
      "bg-secondary-container/10 text-secondary-container border-secondary-container/20",
    description:
      "A seamless last-mile logistics solution featuring real-time tracking, secure Paystack integration, and a highly responsive Flutter-based user experience.",
    icons: ["smartphone", "payments", "location_on"],
    hoverLabel: "View Case Study",
    hoverIcon: "visibility",
    visual: "image",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC2Npv7m3l3H2uW-JfaQMLDXOHg5lZ-KyLaMQ8X-7U-eAuOZB4ZNPGz_e4flloTpeToe2kGEQBfAnEtNx2ljx5rIKAV-tKTiUqOGFX0EPgUUeo8_ykbM02QeQhpp_hhqJvi9XyXeBH9Nd5evHdFyavhVdqtOPe1TCi1fQCPLEdy9WcDzzSpkR_x9OiFF4et-uh9-HE0O0Yp5eCzt0LYk5qAbs7OV7ZUV-0bCNFQEt5Vt0_kA9dHFzL5WUXySqcPD7K65eyJVi3qEqly",
  },
  {
    id: "farcaster",
    category: "data",
    title: "Farcaster Analytics",
    badge: "R + Neynar API",
    badgeClass:
      "bg-on-tertiary-container/10 text-on-tertiary-container border-on-tertiary-container/20",
    description:
      "Advanced statistical modeling of social graphs within the Farcaster ecosystem, extracting sentiment trends and network growth metrics using the Neynar API.",
    icons: ["data_exploration", "hub", "database"],
    hoverLabel: "View Repository",
    hoverIcon: "terminal",
    visual: "data",
  },
  {
    id: "snapjob",
    category: "ai",
    title: "SnapJob AI",
    badge: "OpenAI API",
    badgeClass:
      "bg-on-secondary-fixed-variant/10 text-on-secondary-fixed-variant border-on-secondary-fixed-variant/20",
    description:
      "Intelligent recruitment tool that leverages Large Language Models to match candidates with job descriptions with 94% precision accuracy.",
    icons: ["smart_toy", "work_history", "api"],
    hoverLabel: "Launch Demo",
    hoverIcon: "bolt",
    visual: "ai",
  },
  {
    id: "meal",
    category: "mobile",
    title: "Meal Recipe App",
    badge: "Flutter",
    badgeClass:
      "bg-surface-variant/20 text-on-surface-variant border-outline-variant/30",
    description:
      "A curated culinary experience designed for discovery, featuring offline mode, nutritional breakdowns, and dynamic list management.",
    icons: ["skillet", "favorite", "list_alt"],
    hoverLabel: "Explore Recipes",
    hoverIcon: "restaurant",
    visual: "recipe",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBOh2rAkEyT5NQjxAjA2QxKy-KvWVpI0HcDls7qYPQl0JSXmByOdwkxONJyirjwpulIIzt5-IPmYGzbOXr78yqTvS1s0Cp3jN7ksQpKBX2Ihh6MqnfzPMvvEXGA3_nerveNWfY8gQH8TqFbLGU58Ky3wFMDEhkCB-BL3oRFYnuDGPxzA_M-tbWeQGsZluMEnygP4lZIF49KS-5t9P9dFiffjCFeHoekA7Y3uBPNXYECE_7NIN_v6UncSwwrNDk1-m9L--1Tcp8hxxd5",
  },
];

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === "image" && project.image) {
    return (
      <img
        alt={project.title}
        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
        src={project.image}
      />
    );
  }

  if (project.visual === "data") {
    return (
      <div
        className="flex h-full w-full items-center justify-center bg-[#111] p-12"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="text-center text-white">
          <MaterialIcon
            name="analytics"
            className="mb-4 text-6xl text-accent-yellow"
          />
          <h4 className="font-headline-sm text-white">Data Visualization</h4>
        </div>
      </div>
    );
  }

  if (project.visual === "ai") {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center p-12"
        style={{
          background: "linear-gradient(135deg, #0056fd 0%, #0042c7 100%)",
        }}
      >
        <div className="relative">
          <MaterialIcon
            name="auto_awesome"
            className="text-7xl text-white opacity-20"
          />
          <MaterialIcon
            name="psychology"
            className="absolute inset-0 flex items-center justify-center text-5xl text-white"
            filled
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex h-full w-full items-center justify-center bg-stone-50"
      style={{
        backgroundImage:
          "url('https://www.transparenttextures.com/patterns/cubes.png')",
      }}
    >
      <img
        className="h-48 w-48 rounded-full border-4 border-white object-cover shadow-xl transition-transform duration-500 group-hover:scale-105"
        alt="Meal recipe app preview"
        src={project.image}
      />
    </div>
  );
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<Category>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="overflow-x-hidden bg-surface font-body-md text-on-surface">
      <Navbar active="projects" hideOnScroll />

      <main className="pb-12 md:pb-section-gap pt-20 md:pt-32">
        <section className="mx-auto mb-16 md:mb-24 max-w-container-max px-margin-mobile md:px-margin-desktop w-full">
          <div className="max-w-3xl">
            <span className="mb-3 md:mb-4 block font-label-caps text-label-caps text-secondary text-xs sm:text-sm">
              OLUTAYO J. AJAYI
            </span>
            <h1 className="mb-4 md:mb-6 font-display-lg-mobile text-display-lg-mobile text-primary text-3xl sm:text-4xl md:text-display-lg md:leading-[90px]">
              Portfolio Archive
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant text-sm sm:text-base">
              A curated selection of cross-platform applications and data-driven
              insights. Bridging the gap between robust engineering and intuitive
              design.
            </p>
          </div>
        </section>

        <section className="mx-auto mb-8 md:mb-12 max-w-container-max px-margin-mobile md:px-margin-desktop w-full">
          <div className="flex flex-nowrap md:flex-wrap gap-3 md:gap-8 border-b border-stroke-subtle pb-3 md:pb-4 overflow-x-auto">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`md:-mb-[18px] pb-4 px-3 sm:px-4 min-w-max font-label-caps text-label-caps text-xs sm:text-sm transition-all whitespace-nowrap ${
                    isActive
                      ? "border-b-2 border-primary text-primary"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  <span className="hidden sm:inline">{filter.label}</span>
                  <span className="sm:hidden">{mobileLabels[filter.id]}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop w-full">
          <div className="grid grid-cols-1 gap-6 md:gap-8 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flare-shadow overflow-hidden rounded-xl bg-surface-container-lowest transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-container">
                  <ProjectVisual project={project} />
                  <div className="absolute inset-0 flex items-center justify-center bg-primary/20 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="flex items-center gap-2 rounded-full bg-surface px-4 py-2 sm:px-6 sm:py-2 font-label-caps text-label-caps text-primary text-xs sm:text-sm">
                      <MaterialIcon name={project.hoverIcon} className="text-xs sm:text-sm" />
                      {project.hoverLabel}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="mb-3 md:mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                    <h3 className="font-headline-sm text-headline-sm text-primary text-base sm:text-lg md:text-xl">
                      {project.title}
                    </h3>
                    <span
                      className={`rounded border px-2 py-1 font-label-caps text-[8px] sm:text-[10px] shrink-0 ${project.badgeClass}`}
                    >
                      {project.badge}
                    </span>
                  </div>
                  <p className="mb-4 md:mb-6 line-clamp-2 font-body-md text-on-surface-variant text-xs sm:text-sm">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    {project.icons.map((icon) => (
                      <MaterialIcon
                        key={icon}
                        name={icon}
                        className="text-on-surface-variant text-sm sm:text-base"
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer brand="Portfolio" />
    </div>
  );
}
