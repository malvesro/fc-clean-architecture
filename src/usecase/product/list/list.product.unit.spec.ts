import Product from "../../../domain/product/entity/product";
import ListProductUseCase from "./list.product.usecase";

const mockRepository = () => ({
  create: jest.fn(),
  update: jest.fn(),
  find: jest.fn(),
  findAll: jest.fn(),
});

describe("Unit test list product use case", () => {
  it("lists products as output DTOs", async () => {
    const products = [
      new Product("product-1", "Product 1", 100),
      new Product("product-2", "Product 2", 200),
    ];
    const repository = mockRepository();
    repository.findAll.mockResolvedValue(products);
    const useCase = new ListProductUseCase(repository);

    const output = await useCase.execute({});

    expect(repository.findAll).toHaveBeenCalledTimes(1);
    expect(output).toEqual({
      products: [
        { id: "product-1", name: "Product 1", price: 100 },
        { id: "product-2", name: "Product 2", price: 200 },
      ],
    });
  });

  it("returns an empty list when the repository has no products", async () => {
    const repository = mockRepository();
    repository.findAll.mockResolvedValue([]);
    const useCase = new ListProductUseCase(repository);

    await expect(useCase.execute({})).resolves.toEqual({ products: [] });
  });
});
