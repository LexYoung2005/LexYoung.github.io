"use client";

import { useEffect, useRef } from "react";

/** Progressive enhancement: content remains readable before hydration or without JS. */
export function usePageMotion(pageKey: string) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let revealObserver: IntersectionObserver | undefined;
    const videos = Array.from(root.querySelectorAll("video"));
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting && !preference.matches && !document.hidden) {
          void video.play().catch(() => { /* Autoplay may be unavailable. */ });
        } else video.pause();
      }
    });

    const configureMotion = () => {
      revealObserver?.disconnect();
      root.querySelectorAll("[data-reveal]").forEach((element) => {
        element.removeAttribute("data-reveal-state");
      });
      if (!preference.matches && "IntersectionObserver" in window) {
        revealObserver = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-reveal-state", "visible");
              revealObserver?.unobserve(entry.target);
            }
          }
        }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

        root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
          // Never hide the initial viewport or an already visited section.
          if (element.getBoundingClientRect().top >= window.innerHeight) {
            element.dataset.revealState = "pending";
            revealObserver?.observe(element);
          }
        });
      }
      videos.forEach((video) => {
        videoObserver.unobserve(video);
        videoObserver.observe(video);
      });
    };

    // Run after language/anchor alignment has settled.
    const frame = requestAnimationFrame(configureMotion);
    const handleVisibility = () => {
      if (document.hidden) videos.forEach((video) => video.pause());
      else configureMotion();
    };
    preference.addEventListener("change", configureMotion);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      cancelAnimationFrame(frame);
      revealObserver?.disconnect();
      videoObserver.disconnect();
      root.querySelectorAll("[data-reveal]").forEach((element) => element.removeAttribute("data-reveal-state"));
      preference.removeEventListener("change", configureMotion);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [pageKey]);

  return rootRef;
}
