import { Link } from "react-router-dom";
import { SocialLinks } from "./ui";

type FooterProps = {
  variant?: "home" | "simple";
  brand?: string;
};

export default function Footer({
  variant = "simple",
  brand = "Ajayi.Dev",
}: FooterProps) {
  if (variant === "home") {
    return (
      <footer
        id="contact"
        className="border-t border-stroke-subtle bg-surface px-margin-mobile py-section-gap md:px-margin-desktop"
      >
        <div className="mx-auto max-w-container-max">
          <div className="animate-reveal mb-16 grid grid-cols-1 gap-12 md:mb-32 md:gap-24 lg:grid-cols-2">
            <div className="flex flex-col justify-start md:justify-end">
              <h2 className="mb-6 font-headline-md text-headline-md text-primary md:mb-8">
                Let&apos;s create something meaningful.
              </h2>
              <p className="mb-8 font-body-md text-body-md text-on-surface-variant md:mb-12">
                I&apos;m currently available for freelance projects and
                full-time opportunities.
              </p>
              <a
                href="mailto:olutayo.joshajayi@gmail.com"
                className="text-lg font-bold text-primary underline decoration-secondary/20 underline-offset-8 transition-colors hover:text-secondary break-all md:text-2xl"
              >
                olutayo.joshajayi@gmail.com
              </a>
            </div>
            <div className="flex flex-col justify-start md:justify-end">
              <p className="mb-6 font-label-caps text-label-caps text-on-surface-variant">
                CONNECT WITH ME
              </p>
              <SocialLinks className="gap-6 [&_svg]:h-6 [&_svg]:w-6 md:gap-8 md:[&_svg]:h-8 md:[&_svg]:w-8" />
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-8 border-t border-stroke-subtle pt-8 text-center md:flex-row md:text-left">
            <span className="font-headline-sm text-headline-sm font-semibold text-primary text-sm md:text-base">
              Portfolio
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant text-xs md:text-sm">
              © 2024 Portfolio. All rights reserved.
            </p>
            <div className="flex gap-6 md:gap-8">
              <a
                href="#"
                className="font-label-caps text-label-caps text-on-surface-variant text-xs transition-colors hover:text-secondary"
              >
                PRIVACY
              </a>
              <a
                href="#"
                className="font-label-caps text-label-caps text-on-surface-variant text-xs transition-colors hover:text-secondary"
              >
                TERMS
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-stroke-subtle bg-surface py-section-gap">
      <div className="mx-auto flex max-w-container-max flex-col items-center justify-between gap-8 px-margin-mobile text-center md:flex-row md:px-margin-desktop md:text-left">
        <div>
          <Link
            to="/"
            className="mb-2 block font-headline-sm text-headline-sm font-semibold text-primary text-sm md:text-base"
          >
            {brand}
          </Link>
          <p className="font-body-md text-body-md text-on-surface-variant text-xs md:text-sm">
            © 2024 Portfolio. All rights reserved.
          </p>
        </div>
        <SocialLinks className="gap-6 md:gap-8" />
      </div>
    </footer>
  );
}
