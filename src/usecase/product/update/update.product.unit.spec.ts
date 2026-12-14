import Product from "../../../domain/product/entity/product";
import UpdateProductUseCase from "./update.product.usecase";

const input = { id: "product-1", name: "Updated product", price: 250 };

const mockRepository = () => ({
  create: jest.fn(),
  update: jest.fn(),
  find: jest.fn(),
  findAll: jest.fn(),
});

describe("Unit test update product use case", () => {
  it("updates a product and returns its DTO", async () => {
    const product = new Product(input.id, "Product 1", 100);
    const repository = mockRepository();
    repository.find.mockResolvedValue(product);
    const useCase = new UpdateProductUseCase(repository);

    const output = await useCase.execute(input);

    expect(repository.find).toHaveBeenCalledWith(input.id);
    expect(repository.update).toHaveBeenCalledTimes(1);
    expect(repository.update).toHaveBeenCalledWith(product);
    expect(output).toEqual(input);
  });

  it("does not persist a product with an invalid name", async () => {
    const repository = mockRepository();
    repository.find.mockResolvedValue(new Product(input.id, "Product 1", 100));
    const useCase = new UpdateProductUseCase(repository);

    await expect(useCase.execute({ ...input, name: "" })).rejects.toThrow(
      "Name is required"
    );
    expect(repository.update).not.toHaveBeenCalled();
  });

  it("does not persist a product with a negative price", async () => {
    const repository = mockRepository();
    repository.find.mockResolvedValue(new Product(input.id, "Product 1", 100));
    const useCase = new UpdateProductUseCase(repository);

    await expect(useCase.execute({ ...input, price: -1 })).rejects.toThrow(
      "Price must be greater than zero"
    );
    expect(repository.update).not.toHaveBeenCalled();
  });
});
