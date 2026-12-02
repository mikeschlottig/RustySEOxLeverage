/**
 * Class-name helper `cn()`: joins conditional classes with clsx, then resolves Tailwind conflicts with twMerge.
 * Exports `cn(...inputs)` only.
 */

import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
