import React from "react";
import { LOCAL_DATA } from "@/constants";
import * as productFetchers from "@/fetchers/products";
// import { notFound } from "next/navigation";

const { placeholder } = LOCAL_DATA.images;

const ProductDetails = async ({ id }: { id: string }) => {
  const { data: product, status } = await productFetchers.fetchProduct({ productId: id });

  // if (status === 404) notFound();
  // if (!product) return "No Data";

  return (
    <div>
      {!product ? (
        "Empty"
      ) : (
        <div>
          <img className="max-w-100 mb-10" src={product.thumbnailUrl || placeholder} alt="" />
          <div className=" mb-5">
            <strong>title: </strong>
            <h1 className="font-normal!"> {product.title} </h1>
          </div>
          <p>
            <strong>description:</strong>
            <br />
            {product.body}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
