import { CONTACT_PHONE_DISPLAY } from "@/lib/contact";

export const WHATSAPP_NUMBER = "61279889231";
export const WHATSAPP_DISPLAY_NUMBER = CONTACT_PHONE_DISPLAY;
export const DEFAULT_MESSAGE = "Hello, I'm interested in your PTE preparation services";

export function waLink(message: string = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
