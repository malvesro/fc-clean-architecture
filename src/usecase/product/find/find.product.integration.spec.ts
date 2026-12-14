import { Sequelize } from "sequelize-typescript";
import Product from "../../../domain/product/entity/product";
import ProductModel from "../../../infrastructure/product/repository/sequelize/product.model";
import ProductRepository from "../../../infrastructure/product/repository/sequelize/product.repository";
import FindProductUseCase from "./find.product.usecase";

describe("Integration test find product use case", () => {
  let sequelize: Sequelize;

  beforeEach(async () => {
    sequelize = new Sequelize({
      dialect: "sqlite",
      storage: ":memory:",
      logging: false,
      sync: { force: true },
    });
    await sequelize.addModels([ProductModel]);
    await sequelize.sync();
  });

  afterEach(async () => {
    await sequelize.close();
  });

  it("finds a persisted product by ID", async () => {
    const repository = new ProductRepository();
    await repository.create(new Product("product-1", "Product 1", 100));
    const useCase = new FindProductUseCase(repository);

    await expect(useCase.execute({ id: "product-1" })).resolves.toEqual({
      id: "product-1",
      name: "Product 1",
      price: 100,
    });
  });

  it("reports when the product does not exist", async () => {
    const useCase = new FindProductUseCase(new ProductRepository());

    await expect(useCase.execute({ id: "missing" })).rejects.toThrow(
      "Product not found"
    );
  });
});
