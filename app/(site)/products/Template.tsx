import React from "react";
import { Suspense } from "react";
import ProductsList from "./ProductsList";
import { ProductCardsSkeleton, Breadcrumb } from "@/components/index";

const breadcrumbItems = [
  {
    href: "/",
    label: "Home",
  },
  {
    label: "Products",
  },
];

const Template = () => {
  return (
    <main className="products-page pt-[200px]">
      <section className="showcase">
        <div className="container">
          <Breadcrumb items={breadcrumbItems} />
          <br />
          <h2 className="text-3xl">Products</h2>
          <br />
          <Suspense fallback={<ProductCardsSkeleton />}>
            <ProductsList />
          </Suspense>
        </div>
      </section>
    </main>
  );
};

export default Template;
