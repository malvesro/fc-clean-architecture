import { Sequelize } from "sequelize-typescript";
import Product from "../../../domain/product/entity/product";
import ProductModel from "../../../infrastructure/product/repository/sequelize/product.model";
import ProductRepository from "../../../infrastructure/product/repository/sequelize/product.repository";
import UpdateProductUseCase from "./update.product.usecase";

describe("Integration test update product use case", () => {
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

  it("updates a persisted product", async () => {
    const repository = new ProductRepository();
    await repository.create(new Product("product-1", "Product 1", 100));
    const useCase = new UpdateProductUseCase(repository);

    const output = await useCase.execute({
      id: "product-1",
      name: "Updated product",
      price: 250,
    });
    const persisted = await ProductModel.findOne({
      where: { id: "product-1" },
    });

    expect(output).toEqual({
      id: "product-1",
      name: "Updated product",
      price: 250,
    });
    expect(persisted.toJSON()).toEqual(output);
  });

  it("reports when the product to update does not exist", async () => {
    const useCase = new UpdateProductUseCase(new ProductRepository());

    await expect(
      useCase.execute({ id: "missing", name: "Updated product", price: 250 })
    ).rejects.toThrow("Product not found");
  });
});
