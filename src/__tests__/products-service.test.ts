jest.mock("ky", () => {
  const mockGet = jest.fn();
  return {
    __esModule: true,
    default: {
      get: mockGet,
    },
    HTTPError: class HTTPError extends Error {
      response: { status: number };
      constructor(message: string, status: number) {
        super(message);
        this.name = "HTTPError";
        this.response = { status };
      }
    },
  };
});

import ky from "ky";
import { getProducts, ProductsServiceError } from "@/services/products";

const mockGet = ky.get as jest.Mock;

describe("getProducts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return products array on success", async () => {
    const mockProducts = [
      {
        id: "1",
        code: "P001",
        name: "Test Product",
        description: "A test product",
        image: "test.jpg",
        price: 29.99,
        category: "Electronics",
        quantity: 10,
        inventoryStatus: "INSTOCK",
        rating: 4,
      },
    ];

    mockGet.mockReturnValue({
      json: jest.fn().mockResolvedValue({ data: mockProducts }),
    });

    const result = await getProducts();
    expect(result).toEqual(mockProducts);
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Test Product");
    expect(mockGet).toHaveBeenCalledWith("/mock/products.json", {
      timeout: 10000,
    });
  });

  it("should return empty array when no products", async () => {
    mockGet.mockReturnValue({
      json: jest.fn().mockResolvedValue({ data: [] }),
    });

    const result = await getProducts();
    expect(result).toEqual([]);
    expect(result).toHaveLength(0);
  });

  it("should throw ProductsServiceError on HTTP error", async () => {
    const { HTTPError } = jest.requireMock("ky");
    mockGet.mockReturnValue({
      json: jest.fn().mockRejectedValue(new HTTPError("Server Error", 500)),
    });

    await expect(getProducts()).rejects.toThrow(ProductsServiceError);
  });

  it("should throw ProductsServiceError on network error", async () => {
    mockGet.mockReturnValue({
      json: jest.fn().mockRejectedValue(new TypeError("Network error")),
    });

    await expect(getProducts()).rejects.toThrow(ProductsServiceError);
  });
});
