"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useRef } from "react";
import { Product } from "@/types/product.types";
import { useCart } from "@/lib/redux/features/cart/useCart";
import { useWishlist } from "@/lib/redux/features/wishlist/useWishlist";
import { ROUTES } from "@/constants/routes";
import { useFly } from "@/components/providers/FlyProvider";
import { useToast } from "@/components/ui/ToastStack";

interface Props {
  product: Product;
}

export default function ProductGridCard({ product }: Props) {
  const { flyToCart, flyToWishlist } = useFly();
  const { showToast } = useToast();
  const imgRef = useRef<HTMLDivElement>(null);
  const { isInWishlist, addItem: addToWishlist } = useWishlist();
  const { addItem: addToCart } = useCart();

  const sortedImages =
    product.images && product.images.length > 0
      ? [...product.images].sort((a, b) => {
          if (a.isPrimary && !b.isPrimary) return -1;
          if (!a.isPrimary && b.isPrimary) return 1;
          return a.displayOrder - b.displayOrder;
        })
      : [];
  const primaryImg = sortedImages[0]?.imageUrl;

  const inWishlist = isInWishlist(product.id);
  const hasDiscount =
    product.originalPrice != null && product.originalPrice > product.price;
  const isOOS = product.stockQuantity === 0;

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!inWishlist) {
      const rect = imgRef.current?.getBoundingClientRect();
      if (rect && primaryImg) flyToWishlist(rect, primaryImg);
      try {
        await addToWishlist(product);
        showToast({
          icon: "hugeicons:heart-add",
          title: "Added to Wishlist!",
          variant: "positive",
        });
      } catch {}
    }
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (isOOS) return;
    const rect = imgRef.current?.getBoundingClientRect();
    if (rect && primaryImg) flyToCart(rect, primaryImg);
    try {
      await addToCart(product, 1);
      showToast({
        icon: "hugeicons:shopping-cart-check-in-02",
        title: "Added to Cart!",
        variant: "positive",
      });
    } catch {}
  };

  const href = `${ROUTES.PRODUCT}/${product.slug}`;

  return (
    <div className="card-lift flex flex-col group">
      {/* Image — light-grey rounded box, no card frame */}
      <Link href={href} className="block relative">
        <div
          ref={imgRef}
          className="card-lift-img relative w-full aspect-square overflow-hidden rounded-[10px] bg-[#EFEFEF]"
        >
          {primaryImg ? (
            <Image
              src={primaryImg}
              alt={product.name}
              fill
              sizes="(min-width: 1350px) 20vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gray-100" />
          )}
          <button
            onClick={handleWishlist}
            className={`group/heart absolute top-2 right-2 w-7 h-7 lg:w-8.5 lg:h-8.5 rounded-full bg-white flex items-center justify-center shadow-[0px_1px_3px_0px_#00000026] transition-opacity duration-300 ${
              inWishlist ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
            }`}
            aria-label={inWishlist ? "In wishlist" : "Add to wishlist"}
          >
            <span className="relative inline-block w-3.5 h-3.5 lg:w-4.5 lg:h-4.5">
              <Icon
                icon="fa:heart-o"
                className={`w-full h-full text-foreground transition-opacity ${inWishlist ? "opacity-0" : "group-hover/heart:opacity-0"}`}
              />
              <Icon
                icon="fa:heart"
                className={`w-full h-full text-primary absolute inset-0 transition-opacity ${inWishlist ? "opacity-100" : "opacity-0 group-hover/heart:opacity-100"}`}
              />
            </span>
          </button>
        </div>
      </Link>

      {/* Brand + title */}
      <Link href={href} className="mt-3 lg:mt-4">
        {product.brand?.name && (
          <p className="font-inter font-normal text-[11px] lg:text-[13px] leading-none uppercase tracking-[0.04em] text-[#4B4B4B] mb-1.5">
            {product.brand.name}
          </p>
        )}
        <p
          title={product.name}
          className="font-inter font-bold text-[14px] lg:text-[18px] leading-[1.3] text-black line-clamp-2 hover:text-primary transition-colors"
        >
          {product.name}
        </p>
      </Link>

      {/* Price */}
      <div className="mt-1.5 lg:mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="whitespace-nowrap font-inter font-normal text-[15px] lg:text-[18px] leading-none text-[#4B4B4B]">
          Rs. {product.price.toLocaleString()}
        </span>
        {hasDiscount && (
          <span className="whitespace-nowrap font-inter font-normal text-[13px] lg:text-[16px] leading-none line-through text-[#9A9A9A]">
            Rs. {product.originalPrice!.toLocaleString()}
          </span>
        )}
      </div>

      {/* Add to cart — text link in place of the reference's "Learn more" */}
      <div className="mt-auto pt-2.5 lg:pt-3.5">
        {isOOS ? (
          <span className="font-inter font-normal text-[13px] lg:text-[15px] leading-none text-[#9A9A9A]">
            Out of stock
          </span>
        ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            className="font-inter font-normal text-[13px] lg:text-[15px] leading-none text-black underline-offset-4 hover:underline hover:text-primary transition-colors"
          >
            Add to cart
          </button>
        )}
      </div>
    </div>
  );
}
