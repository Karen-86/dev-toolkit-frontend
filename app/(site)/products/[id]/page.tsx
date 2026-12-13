import React from "react";
import Template from "./Template";
import * as productFetchers from "@/fetchers/products";

// export const revalidate = 60; // 1min
// export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = (await params).id;
  const { data } = await productFetchers.fetchProduct({ productId: id });

  return {
    title: data?.title,
    description: data?.body,
    openGraph: {
      title: data?.title,
      description: data?.body,
      siteName: data?.title,
      type: "article",
      // images: data.images?.map((img: any) => `${img.url}`) || [], // Open Graph doesn’t support base64 data URIs.
    },
  };
};

// export async function generateStaticParams() {
//   const { data } = await productFetchers.fetchProducts();
//   const products = data ?? [];

//   return products.map((product) => ({id: String(product.id) }));
// }

const Product = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = (await params).id;

  return <Template id={id} />;
};

export default Product;
