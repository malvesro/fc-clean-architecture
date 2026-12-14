import CreateProductUseCase from "./create.product.usecase";

const input = { name: "Product 1", price: 100 };

const mockRepository = () => ({
  create: jest.fn(),
  update: jest.fn(),
  find: jest.fn(),
  findAll: jest.fn(),
});

describe("Unit test create product use case", () => {
  it("creates a product and returns its DTO", async () => {
    const repository = mockRepository();
    const useCase = new CreateProductUseCase(repository);

    const output = await useCase.execute(input);

    expect(output).toEqual({ id: expect.any(String), ...input });
    expect(repository.create).toHaveBeenCalledTimes(1);
    expect(repository.create).toHaveBeenCalledWith(
      expect.objectContaining(output)
    );
  });

  it("rejects an empty product name", async () => {
    const useCase = new CreateProductUseCase(mockRepository());

    await expect(useCase.execute({ name: "", price: 100 })).rejects.toThrow(
      "Name is required"
    );
  });

  it("rejects a negative product price", async () => {
    const useCase = new CreateProductUseCase(mockRepository());

    await expect(useCase.execute({ name: "Product 1", price: -1 })).rejects.toThrow(
      "Price must be greater than zero"
    );
  });
});
