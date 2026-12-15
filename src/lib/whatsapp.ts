export const WHATSAPP_NUMBER = "61279889231";
export const DEFAULT_MESSAGE = "Hello, I'm interested in your PTE preparation services";

export function waLink(message: string = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DISPLAY_NUMBER = '+61 2 7988 9231';
