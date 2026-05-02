import { SiWhatsapp } from "react-icons/si";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/910000000000?text=Hello%20Smiles%20Dental%20Clinic,%20I%20would%20like%20to%20book%20an%20appointment."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 p-4 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center group"
      data-testid="floating-whatsapp-btn"
    >
      <SiWhatsapp className="w-8 h-8" />
      <span className="absolute right-full mr-4 bg-foreground text-background text-sm py-1.5 px-3 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-translate-x-2 transition-all duration-300 whitespace-nowrap shadow-md font-medium">
        Chat with us
      </span>
    </a>
  );
}
