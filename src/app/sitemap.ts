import { MetadataRoute } from "next";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/lib/mockData";

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://dropkart.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const productRoutes = MOCK_PRODUCTS.map((product) => ({
    url: `${BASE_URL}/product/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  const categoryRoutes = MOCK_CATEGORIES.map((cat) => ({
    url: `${BASE_URL}/products?category=${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const staticRoutes = [
    { url: `${BASE_URL}`, priority: 1.0, changeFrequency: "daily" as const },
    {
      url: `${BASE_URL}/products`,
      priority: 0.9,
      changeFrequency: "daily" as const,
    },
    {
      url: `${BASE_URL}/categories`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${BASE_URL}/about`,
      priority: 0.5,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/contact`,
      priority: 0.5,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/faq`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: `${BASE_URL}/refund-policy`,
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: `${BASE_URL}/shipping-policy`,
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: `${BASE_URL}/terms`,
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ].map((r) => ({ ...r, lastModified: new Date() }));

  return [...staticRoutes, ...productRoutes, ...categoryRoutes];
}
