"use client";

import HeroSlider from "@/components/home/HeroSlider";
import NewArrivals from "@/components/home/NewArrivals";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import SpecialOffers from "@/components/home/SpecialOffers";
import HomepageFeatured from "@/components/home/HomepageFeatured";
import OurProducts from "@/components/home/OurProducts";

export default function HomePage() {
  return (
    <div>
      {/* Hero — full width, pull up to cancel Navbar's mb-12.5 */}
      <div className="-mt-12.5">
        <HeroSlider />
      </div>

      {/* New Arrivals — 5 items, 70px below the hero */}
      <div className="page-wrapper mt-17.5">
        <NewArrivals limit={5} />
      </div>

      {/* Best Sellers — 10 items, 70px below new arrivals */}
      <div className="page-wrapper mt-17.5">
        <FeaturedProducts />
      </div>

      {/* Special Offers — 10 items, 70px below best sellers */}
      <div className="page-wrapper mt-17.5">
        <SpecialOffers limit={10} />
      </div>

      {/* Homepage Featured (2 products + Skin Concerns between) — 70px gap */}
      <div className="mt-17.5">
        <HomepageFeatured />
      </div>

      {/* Our Products — 15 random products, 70px below homepage featured */}
      <div className="page-wrapper mt-17.5">
        <OurProducts />
      </div>
    </div>
  );
}
