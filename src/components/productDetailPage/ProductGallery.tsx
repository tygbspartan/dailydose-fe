"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { ProductImage } from "@/types/product.types";

export default function ProductGallery({
  images,
  name,
}: {
  images: ProductImage[];
  name: string;
}) {
  const sorted = useMemo(
    () =>
      [...(images ?? [])].sort((a, b) => {
        if (a.isPrimary && !b.isPrimary) return -1;
        if (!a.isPrimary && b.isPrimary) return 1;
        return a.displayOrder - b.displayOrder;
      }),
    [images]
  );

  const [selected, setSelected] = useState(0);
  const mainImage = sorted[selected];

  // Desktop thumbnail column: show an up/down arrow when it can scroll that
  // way. Only on desktop, where the column is vertical (on mobile the strip
  // scrolls sideways by swipe). The ResizeObserver also runs once on start.
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [thumbScroll, setThumbScroll] = useState({ up: false, down: false });
  useEffect(() => {
    const el = thumbsRef.current;
    if (!el) return;
    const update = () => {
      const vertical = getComputedStyle(el).flexDirection === "column";
      const up = vertical && el.scrollTop > 1;
      const down =
        vertical && el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      setThumbScroll((prev) =>
        prev.up === up && prev.down === down ? prev : { up, down }
      );
    };
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [sorted.length]);

  const scrollThumbs = (dir: 1 | -1) => {
    const el = thumbsRef.current;
    if (el) el.scrollBy({ top: dir * el.clientHeight * 0.75 });
  };

  return (
    // On desktop a grid: a narrow fixed thumbnail column, then the main image.
    // The row's height comes from the square main image only, so any number of
    // photos never makes the gallery grow — extra thumbnails scroll instead.
    <div className="w-full lg:w-1/2 flex flex-col lg:grid lg:grid-cols-[5.5rem_minmax(0,1fr)] lg:gap-3">
      {/* Main image — top on mobile, right on desktop */}
      <div className="order-1 lg:order-2 w-full relative aspect-square overflow-hidden bg-[#F8F8F8]">
        {mainImage ? (
          <Image
            src={mainImage.imageUrl}
            alt={mainImage.altText ?? name}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            quality={90}
            className="object-contain"
            priority
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <span className="font-inter text-sm text-gray-400">No image</span>
          </div>
        )}
      </div>

      {/* Thumbnails — below on mobile (x-scroll); on desktop a column as tall
          as the main image that scrolls up/down. */}
      {sorted.length > 0 && (
        <div className="order-2 lg:order-1 relative mt-3.75 lg:mt-0">
          <div
            ref={thumbsRef}
            className="flex flex-row lg:flex-col gap-2.5 lg:gap-3 overflow-x-auto lg:overflow-x-hidden lg:overflow-y-auto lg:absolute lg:inset-0 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {sorted.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setSelected(idx)}
                aria-label={`Show image ${idx + 1} of ${sorted.length}`}
                aria-current={selected === idx || undefined}
                className={`relative thumb-strip-item aspect-square shrink-0 overflow-hidden bg-[#F8F8F8] border-[0.5px] border-[#C9C9C9] transition-all ${
                  selected === idx
                    ? "shadow-[0px_2px_4px_0px_#00000026]"
                    : "opacity-60 hover:opacity-90"
                }`}
              >
                <Image
                  src={img.imageUrl}
                  // The button is labelled, so the thumbnail is decorative.
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 88px, 33vw"
                  quality={90}
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          {/* Desktop: arrows appear only when there are more photos than fit. */}
          {thumbScroll.up && (
            <button
              type="button"
              onClick={() => scrollThumbs(-1)}
              aria-label="Previous photos"
              className="absolute left-1/2 top-1 z-10 hidden h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-[#C9C9C9] bg-white text-black shadow-[0px_2px_4px_0px_#00000026] hover:bg-gray-50 lg:flex"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
          )}
          {thumbScroll.down && (
            <button
              type="button"
              onClick={() => scrollThumbs(1)}
              aria-label="More photos"
              className="absolute bottom-1 left-1/2 z-10 hidden h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-[#C9C9C9] bg-white text-black shadow-[0px_2px_4px_0px_#00000026] hover:bg-gray-50 lg:flex"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
