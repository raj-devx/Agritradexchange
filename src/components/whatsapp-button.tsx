import { BRAND } from "@/lib/brand";

const NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP ?? BRAND.whatsapp).replace(/\D/g, "");
const TEXT = encodeURIComponent("Hello AgriTradeXchange, I would like to know more about buying / selling produce.");

/** Floating WhatsApp click-to-chat button (sits above the mobile action bar). */
export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${NUMBER}?text=${TEXT}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-[5.5rem] right-4 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(0,0,0,0.45)] ring-2 ring-white/80 transition-transform hover:scale-105 md:bottom-6 md:right-6"
    >
      <svg viewBox="0 0 32 32" className="size-7 fill-current" aria-hidden="true">
        <path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.55 4.19 1.6 6.02L4 29l8.12-1.57a12.03 12.03 0 0 0 3.92.66C22.68 28.09 28 22.69 28 16.06 28 9.4 22.68 3 16.04 3Zm0 22.07c-1.24 0-2.45-.27-3.56-.8l-.5-.24-4.82.93.99-4.68-.27-.52a9.1 9.1 0 0 1-1.4-4.74c0-5.03 4.1-9.12 9.15-9.12 5.04 0 9.1 4.09 9.1 9.15 0 5.03-4.06 9.02-8.69 9.02Zm5.02-6.8c-.27-.14-1.63-.8-1.88-.9-.25-.09-.44-.14-.62.14-.18.27-.7.9-.86 1.08-.16.18-.32.2-.6.07-.27-.14-1.16-.43-2.2-1.37-.81-.72-1.36-1.62-1.52-1.89-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.62-1.5-.85-2.05-.22-.54-.45-.47-.62-.48h-.53c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29 0 1.35.98 2.65 1.12 2.83.14.18 1.94 2.96 4.7 4.15.66.28 1.17.45 1.57.58.66.21 1.26.18 1.73.11.53-.08 1.63-.67 1.86-1.31.23-.65.23-1.2.16-1.31-.07-.12-.25-.18-.52-.32Z" />
      </svg>
    </a>
  );
}
