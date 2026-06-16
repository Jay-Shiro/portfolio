import { useEffect, useRef, useState, type ReactNode } from "react";

export default function Reveal({
  children,
  className = "",
  initiallyActive = false,
}: {
  children: ReactNode;
  className?: string;
  initiallyActive?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(initiallyActive);

  useEffect(() => {
    if (initiallyActive) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [initiallyActive]);

  return (
    <div ref={ref} className={`reveal ${active ? "active" : ""} ${className}`}>
      {children}
    </div>
  );
}
