import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/** يثبّت اتجاه الأرقام والرموز (‎-150‎، ‎+200‎، ‎#1‎) داخل النص العربي حتى لا تنقلب الإشارة */
export const ltr = (value: string | number) => `\u2066${value}\u2069`;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
