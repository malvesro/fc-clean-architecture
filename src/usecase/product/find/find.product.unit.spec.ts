import Product from "../../../domain/product/entity/product";
import FindProductUseCase from "./find.product.usecase";

const mockRepository = () => ({
  create: jest.fn(),
  update: jest.fn(),
  find: jest.fn(),
  findAll: jest.fn(),
});

describe("Unit test find product use case", () => {
  it("finds a product by ID and returns its DTO", async () => {
    const product = new Product("product-1", "Product 1", 100);
    const repository = mockRepository();
    repository.find.mockResolvedValue(product);
    const useCase = new FindProductUseCase(repository);

    const output = await useCase.execute({ id: product.id });

    expect(repository.find).toHaveBeenCalledWith(product.id);
    expect(output).toEqual({ id: product.id, name: product.name, price: product.price });
  });

  it("propagates an error when the product is not found", async () => {
    const repository = mockRepository();
    repository.find.mockRejectedValue(new Error("Product not found"));
    const useCase = new FindProductUseCase(repository);

    await expect(useCase.execute({ id: "missing" })).rejects.toThrow(
      "Product not found"
    );
  });
});
