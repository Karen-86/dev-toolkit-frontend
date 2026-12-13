// ---------------- DOMAIN / UI ----------------
export type Product = {
  id: number;
  title: string;
  thumbnailUrl: string;
  body?: string
};

// export type ProductWithImage = Product & {
//   primaryImage: string;
// };

// ---------------- API REQUESTS ----------------

// export type CreateProductInput = {
//   title: string;
//   description?: string;
//   thumbnailUrl: string;
// };

// export type UpdateProductInput = Partial<CreateProductInput>;

// ---------------- API RESPONSES ----------------

export type ProductApi = Product & {
  authorId: string;
  createdAt: string;
  updatedAt: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T | null;
  status?: any;
};

export type ProductsApiResponse = ApiResponse<ProductApi[]>;
export type ProductApiResponse = ApiResponse<ProductApi>;
