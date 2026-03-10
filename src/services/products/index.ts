import { useQuery } from "@tanstack/react-query";
import ky, { HTTPError } from "ky";
import type { Product } from "./types";

export class ProductsServiceError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
  ) {
    super(message);
    this.name = "ProductsServiceError";
  }
}

export const getProducts = async (): Promise<Product[]> => {
  try {
    const res = await ky
      .get("/mock/products.json", { timeout: 10000 })
      .json<{ data: Product[] }>();
    return res.data;
  } catch (error) {
    if (error instanceof HTTPError) {
      throw new ProductsServiceError(
        `Failed to fetch products: ${error.message}`,
        error.response.status,
      );
    }
    throw new ProductsServiceError("Failed to fetch products");
  }
};

export const useProducts = () =>
  useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: getProducts,
  });
