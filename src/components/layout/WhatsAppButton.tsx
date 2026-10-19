// Floating "Chat with us" button (bottom-right on every marketing page).
// When the WhatsApp number is set in config/site.ts it opens WhatsApp; until then it scrolls to the planner.

import { Icon } from '@/components/ui';
import { site } from '@/config/site';

export default function WhatsAppButton() {
  const digits = site.whatsapp.replace(/\D/g, '');
  const href = digits ? `https://wa.me/${digits}` : '/#start';
  return (
    <a
      href={href}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[calc(20px+env(safe-area-inset-bottom,0px))] right-5 z-[70] inline-flex h-[52px] items-center gap-[9px] rounded-full bg-[#1FAF5A] pl-3.5 pr-[18px] text-[14.5px] font-bold text-white no-underline shadow-[0_3px_0_#13813F,0_14px_30px_-10px_rgba(19,129,63,.7)] max-sm:px-3.5"
    >
      <Icon id="wa" className="h-[22px] w-[22px]" />
      <span className="max-sm:hidden">Chat with us</span>
    </a>
  );
}
