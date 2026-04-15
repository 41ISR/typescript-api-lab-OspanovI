import { apiClient } from "./client";
import type { ProductsResponse, ProductResponse } from "../types";

export const productsApi = {
  getAll: (params?: { limit?: number; sort?: "asc" | "desc" }, signal?: AbortSignal) =>
    apiClient.get<ProductsResponse>("/products", params, signal),

  getById: (id: number | string, signal?: AbortSignal) =>
    apiClient.get<ProductResponse>(`/products/${id}`, undefined, signal),

  getCategories: (signal?: AbortSignal) =>
    apiClient.get<string[]>("/products/categories", undefined, signal),

  getByCategory: (category: string, signal?: AbortSignal) =>
    apiClient.get<ProductsResponse>(`/products/category/${category}`, undefined, signal),
};
