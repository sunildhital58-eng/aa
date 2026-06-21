import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNPR(amount: number): string {
  return `रू ${amount.toLocaleString()}`;
}

export function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (days > 0) return `${days} दिन अगाडि`;
  if (hours > 0) return `${hours} घण्टा अगाडि`;
  if (mins > 0) return `${mins} मिनेट अगाडि`;
  return "भर्खर";
}

export const ORDER_STATUS_MAP: Record<string, { label: string; color: string }> = {
  pending:    { label: "पेन्डिङ",    color: "bg-yellow-100 text-yellow-800" },
  confirmed:  { label: "कन्फर्म",    color: "bg-blue-100 text-blue-800" },
  processing: { label: "प्रोसेसिङ",  color: "bg-purple-100 text-purple-800" },
  shipped:    { label: "शिप भयो",    color: "bg-cyan-100 text-cyan-800" },
  delivered:  { label: "डेलिभर भयो", color: "bg-green-100 text-green-800" },
  cancelled:  { label: "रद्द भयो",   color: "bg-red-100 text-red-800" },
};
