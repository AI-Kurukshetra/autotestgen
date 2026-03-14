import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(date) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
}

export function titleFromUrl(url) {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname === "/" ? "homepage" : parsed.pathname.replace(/\//g, " ").trim();
    return `${parsed.hostname} ${path}`.trim();
  } catch {
    return "Generated test suite";
  }
}
