import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

type IconProps = {
  name: string;
  className?: string;
  filled?: boolean;
};

export default function MaterialIcon({
  name,
  className = "",
  filled = false,
}: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={
        filled
          ? {
              fontVariationSettings:
                "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24",
            }
          : undefined
      }
    >
      {name}
    </span>
  );
}

type SocialLink = {
  icon: typeof FaXTwitter | typeof FaLinkedin | typeof FaGithub;
  href: string;
  label: string;
};

export function SocialLinks({ className = "" }: { className?: string }) {
  const links: SocialLink[] = [
    {
      icon: FaXTwitter,
      href: "https://twitter.com/JaMorty04",
      label: "X",
    },
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/olutayo-ajayi",
      label: "LinkedIn",
    },
    {
      icon: FaGithub,
      href: "https://github.com/Jay-Shiro",
      label: "GitHub",
    },
  ];

  return (
    <div className={`flex gap-6 ${className}`}>
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="text-on-surface-variant transition-colors hover:text-secondary"
          >
            <Icon className="h-8 w-8" />
          </a>
        );
      })}
    </div>
  );
}
