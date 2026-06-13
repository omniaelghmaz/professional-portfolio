import { WHATSAPP_NUMBER } from "@/constants/whatsapp";

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Dr. Omnia, I would like to request more information about your clinical case portfolio.";

export const CASE_PORTFOLIO_WHATSAPP_MESSAGE = DEFAULT_WHATSAPP_MESSAGE;
