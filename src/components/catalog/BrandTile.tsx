import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import type { BrandListItem } from "@/lib/server/catalog";

/** Columns 2 → 3 → 4 → 6, so 6 or 12 brands fill whole rows. */
export const BRAND_GRID =
  "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-5 xl:grid-cols-6";

/* One brand as a tile linking to its page (/brand/<slug>): the logo in full
   colour with the brand's name under it. Lifts on hover (see .tile-lift). */
export function BrandTile({ brand }: { brand: BrandListItem }) {
  return (
    <Link
      href={`${ROUTES.BRAND}/${brand.slug}`}
      className="tile-lift group flex aspect-3/2 w-full flex-col items-center justify-center gap-2.5 rounded-2xl border border-[#E5E5E5] bg-white p-4 lg:p-5"
    >
      {brand.logoUrl ? (
        <span className="relative block h-1/2 w-4/5">
          <Image
            src={brand.logoUrl}
            // The name is written right below, so the logo needs no alt.
            alt=""
            fill
            sizes="(min-width: 1280px) 12vw, (min-width: 768px) 20vw, 40vw"
            className="object-contain"
          />
        </span>
      ) : null}
      <span className="text-center font-montserrat text-[12px] font-semibold uppercase tracking-[0.08em] text-black transition-colors group-hover:text-primary lg:text-[13px]">
        {brand.name}
      </span>
    </Link>
  );
}
