"use client";

import { useEffect, useState } from "react";

export default function PortfolioMotion() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll(".reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.18,
      },
    );

    revealItems.forEach((item, index) => {
      const element = item as HTMLElement;

      if (!element.style.getPropertyValue("--reveal-delay")) {
        const isHeroReveal = Boolean(element.closest("#top"));
        const baseDelay = isHeroReveal ? 420 : 90;
        const staggerDelay = Math.min(index % 6, 5) * (isHeroReveal ? 180 : 90);

        element.style.setProperty(
          "--reveal-delay",
          `${baseDelay + staggerDelay}ms`,
        );
      }

      observer.observe(element);
    });

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`back-to-top fixed bottom-5 left-5 z-50 grid size-12 place-items-center rounded-full border border-[#B9975B]/45 bg-[#411824] text-xl font-semibold text-white shadow-[0_18px_45px_rgba(65,24,36,0.24)] hover:bg-[#5B2333] sm:bottom-7 sm:left-7 ${
        showBackToTop ? "is-visible" : ""
      }`}
    >
      ↑
    </button>
  );
}
