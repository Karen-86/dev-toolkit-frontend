import React from "react";
import { LOCAL_DATA } from "@/constants";
import Link from "next/link";
import { Button } from "@/components/button/Button";
import type { Product } from "@/types/products";

const { placeholder } = LOCAL_DATA.images;

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="shadow border rounded-xl p-5 flex flex-col">
      <img src={placeholder} alt="" className="rounded-xl mx-auto mb-[1rem] block" />
      <h4 className="flex-1   mb-[1rem] text-sm text-center">{product.title}</h4>
      <Link href={`products/${product.id}`} className="block">
        <Button text="Go to" variant="outline" className="w-full" />
      </Link>
    </div>
  );
};

export default ProductCard;
