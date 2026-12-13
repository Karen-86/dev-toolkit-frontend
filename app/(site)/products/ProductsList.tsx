import React from "react";
import Link from "next/link";
import LOCAL_DATA from "@/constants/localData";
import { Button } from "@/components/index";
import * as productFetchers from "@/fetchers/products";
import {ProductCard} from "@/components/index";

const ProductsList = async () => {
  const {data} = await productFetchers.fetchProducts();

  return (
    <div className="card-group products-card-group grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-2.5 gap-y-10">
      {!data || !data?.length
        ? "Empty"
        : data.map((product, index) => {
            return <ProductCard key={index} product={product} />;
          })}
    </div>
  );
};

export default ProductsList;
