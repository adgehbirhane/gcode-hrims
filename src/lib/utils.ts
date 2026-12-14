import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "December 08, 2026" → "2026-12-08" */
export function toIsoDate(date: string) {
  return new Date(`${date} UTC`).toISOString().slice(0, 10);
}
