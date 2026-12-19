import request, { createHeaders } from "@/lib/api/client";

export const getProducts = async ({ limit }: any = {}) => {
  let url = "/photos";
  if (limit) url += "?_limit=30";
  const headers = createHeaders();
  
  return request({ url, method: "GET", headers });
};

export const getProduct = async ({ id }: any) => {
  const url = `/photos/${id}`;
  const headers = createHeaders();
  return request({ url, method: "GET", headers });
};
