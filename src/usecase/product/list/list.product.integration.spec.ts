import { Sequelize } from "sequelize-typescript";
import Product from "../../../domain/product/entity/product";
import ProductModel from "../../../infrastructure/product/repository/sequelize/product.model";
import ProductRepository from "../../../infrastructure/product/repository/sequelize/product.repository";
import ListProductUseCase from "./list.product.usecase";

describe("Integration test list product use case", () => {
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

  it("lists products persisted in the database", async () => {
    const repository = new ProductRepository();
    await repository.create(new Product("product-1", "Product 1", 100));
    await repository.create(new Product("product-2", "Product 2", 200));
    const useCase = new ListProductUseCase(repository);

    await expect(useCase.execute({})).resolves.toEqual({
      products: [
        { id: "product-1", name: "Product 1", price: 100 },
        { id: "product-2", name: "Product 2", price: 200 },
      ],
    });
  });

  it("returns an empty list when the database has no products", async () => {
    const useCase = new ListProductUseCase(new ProductRepository());

    await expect(useCase.execute({})).resolves.toEqual({ products: [] });
  });
});
