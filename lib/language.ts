"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Lang } from "./projects";

const eventName = "homepage-language-change";

function subscribe(callback: () => void) {
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener(eventName, callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener("popstate", callback);
  };
}

function getLanguage(): Lang {
  const requested = new URLSearchParams(window.location.search).get("lang");
  if (requested === "zh" || requested === "en") return requested;
  try {
    const saved = window.localStorage.getItem("homepage-lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch { /* Persistence is optional. */ }
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export function setLanguage(lang: Lang) {
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang);
  window.history.replaceState(null, "", url);
  try { window.localStorage.setItem("homepage-lang", lang); } catch { /* Persistence is optional. */ }
  window.dispatchEvent(new Event(eventName));
}

export function useLanguage() {
  const lang = useSyncExternalStore(subscribe, getLanguage, () => "zh" as Lang);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    // Translation changes section heights after hydration; align the requested
    // anchor again once the selected language has been rendered.
    const frame = window.requestAnimationFrame(() => {
      const anchor = window.location.hash.slice(1);
      if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: "instant", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [lang]);
  return lang;
}
