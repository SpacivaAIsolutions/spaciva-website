import { useId } from "react";
import { ChevronDown } from "lucide-react";

/**
 * FAQ cards with the first one open and one open at a time. Built on <details>, like the
 * guide and industry pages, so every answer is in the server HTML even while it is closed.
 */
export default function FaqAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const group = useId();

  return (
    <div>
      {faqs.map((faq, index) => (
        <details
          key={faq.q}
          name={group}
          open={index === 0}
          className="group border border-[#E2E8F0] bg-white rounded-2xl mb-4 shadow-sm hover:border-[#C4B5FD] transition-colors"
        >
          <summary className="px-6 py-5 flex justify-between items-center cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="flex-1 min-w-0 pr-3 font-bold text-base sm:text-lg text-[#0F172A]">{faq.q}</span>
            <ChevronDown className="w-5 h-5 shrink-0 text-[#7C3AED] transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <div className="px-6 pb-5 text-[#334155] leading-relaxed">{faq.a}</div>
        </details>
      ))}
    </div>
  );
}
