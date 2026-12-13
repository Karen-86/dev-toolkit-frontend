import { ProductsApiResponse, ProductApiResponse } from "@/types/products";

const jsonplaceholder = process.env.NEXT_PUBLIC_JSONPLACEHOLDER || "https://jsonplaceholder.typicode.com";

export const urls = {
  jsonplaceholder,
};

export const fetchProducts = async (): Promise<ProductsApiResponse> => {
  const res = await fetch(`${urls.jsonplaceholder}/photos?_limit=10`, {
    // cache: "no-store", // Always fetch fresh data; page equivalent: dynamic = "force-dynamic"
    // cache: "force-cache", // Cache the response; page equivalent: dynamic = "force-static" (not exactly equivalent)
    next: { revalidate: 60 } // Revalidate cached data after 60 seconds; page equivalent: revalidate = 60
  });
  // await new Promise((resolve) => setTimeout(() => resolve("_"), 3000));

  const data = await res.json();
  if (!res.ok) return { success: false, message: data.message || "Products not found", data: null, status: res.status };

  return { success: true, message: data.message, data, status: res.status };
};

export const fetchProduct = async ({ productId = "" }): Promise<ProductApiResponse> => {
  const res = await fetch(`${urls.jsonplaceholder}/posts/${productId}`, {
    // cache: "no-store", // Always fetch fresh data; page equivalent: dynamic = "force-dynamic"
    // cache: "force-cache", // Cache the response; page equivalent: dynamic = "force-static" (not exactly equivalent)
    next: { revalidate: 60 } // Revalidate cached data after 60 seconds; page equivalent: revalidate = 60
  });
  // await new Promise((resolve) => setTimeout(() => resolve("_"), 3000));

  const data = await res.json();
  if (!res.ok) return { success: false, message: data.message || "Product not found", data: null, status: res.status };

  return { success: true, message: data.message, data, status: res.status };
};
