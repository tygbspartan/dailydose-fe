import type { ReactNode } from "react";

export type AccordionSection = {
  id: string;
  title: string;
  content: ReactNode;
  defaultOpen?: boolean;
};

/**
 * Product info accordion (Details / How to Use / Ingredients). Built on native
 * <details>/<summary>, so it works without client JS, is keyboard accessible,
 * and each section opens and closes independently.
 */
export default function ProductOverviewAccordion({
  sections,
}: {
  sections: AccordionSection[];
}) {
  if (sections.length === 0) return null;

  return (
    <div className="border-t border-[#E5E5E5]">
      {sections.map((section) => (
        <details
          key={section.id}
          open={section.defaultOpen}
          className="group border-b border-[#E5E5E5]"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 select-none [&::-webkit-details-marker]:hidden">
            <span className="font-inter font-medium text-[14px] lg:text-base uppercase tracking-[0.04em] text-black">
              {section.title}
            </span>
            {/* Plus that turns into a minus when open */}
            <span
              aria-hidden="true"
              className="relative h-3.5 w-3.5 shrink-0 text-black"
            >
              <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-200 group-open:scale-y-0" />
            </span>
          </summary>
          <div className="pb-5 font-inter font-normal text-[14px] lg:text-base leading-6 tracking-[0.02em] text-[#4B4B4B]">
            {section.content}
          </div>
        </details>
      ))}
    </div>
  );
}
