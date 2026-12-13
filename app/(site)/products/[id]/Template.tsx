import React from "react";
import { Breadcrumb } from "@/components/index";
import ProductDetails from "./ProductDetails";
import { Suspense } from "react";
import { ProductCardSkeleton } from "@/components/index";

const Template = async ({ id }: { id: string }) => {
  const breadcrumbItems = [
    {
      href: "/",
      label: "Home",
    },
    {
      href: "/not-found",
      label: "Not Found",
    },
    {
      href: "/products",
      label: "Products",
    },
    {
      label: "Product " + id,
    },
  ];

  return (
    <main className="product-page pt-[200px]">
      <section>
        <div className="container">
          <Breadcrumb items={breadcrumbItems} />
          <br />
          <br />
          <Suspense fallback={<div className="max-w-[500px]"><ProductCardSkeleton  /></div>}>
            <ProductDetails id={id} />
          </Suspense>
        </div>
      </section>
    </main>
  );
};

export default Template;
