import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind classes safely, resolving conflicts without duplicating classes.
 * @param inputs - Array of class names or conditional class objects.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}