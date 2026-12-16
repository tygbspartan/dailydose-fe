import type { Metadata } from "next";
import { SITE_URL, buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { getAllBrands } from "@/lib/server/catalog";
import { BRAND_GRID, BrandTile } from "@/components/catalog/BrandTile";

// Built on the server; refreshed hourly.
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const names = (await getAllBrands()).map((b) => b.name);
  const list =
    names.length > 1
      ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
      : names[0] ?? "";
  const title = "Shop by Brand — Genuine Skincare Brands in Nepal | Daily Dose";
  const description = `Shop authentic skincare and personal care by brand at Daily Dose Nepal${
    list ? `: ${list}` : ""
  }.`.slice(0, 160);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/brands" },
    openGraph: { title, description, url: "/brands", type: "website" },
  };
}

export default async function BrandsPage() {
  const brands = await getAllBrands();
  const url = `${SITE_URL}/brands`;

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Brands at Daily Dose",
    url,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: brands.length,
      itemListElement: brands.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/brand/${b.slug}`,
        name: b.name,
      })),
    },
  };
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Brands", url },
  ]);

  return (
    <div className="page-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="flex justify-center">
        <div className="w-fit">
          <h1 className="text-center font-montserrat text-[22px] font-semibold leading-tight text-black lg:text-[28px]">
            Shop by Brand
          </h1>
          <div className="h-0.5 bg-primary mt-1.5" />
        </div>
      </div>
      <p className="mx-auto mt-4 max-w-2xl text-center font-inter text-[14px] leading-6 text-[#4B4B4B] lg:text-[15px]">
        Every brand we carry, all genuine. Pick a brand to see its products.
      </p>

      {brands.length === 0 ? (
        <p className="mt-10 text-center font-inter text-gray-500">
          Brands will appear here soon.
        </p>
      ) : (
        <ul className={`mt-8 lg:mt-10 ${BRAND_GRID}`}>
          {brands.map((brand) => (
            <li key={brand.id}>
              <BrandTile brand={brand} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
