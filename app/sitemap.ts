import * as productFetchers from "@/fetchers/products";
import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data } = await productFetchers.fetchProducts();
  const products = data ?? [];

  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/products/${product.id}`,
    lastModified: product.updatedAt || new Date(),
  }));

  //   console.log("SITEMAP ENTRIES:", productEntries.length);

  return [
    {
      url: `${siteUrl}`,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/terms-of-use`,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/products`,
      lastModified: new Date(),
    },
    ...productEntries,
  ];
}
