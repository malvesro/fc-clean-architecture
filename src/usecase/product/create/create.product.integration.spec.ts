import { Sequelize } from "sequelize-typescript";
import ProductModel from "../../../infrastructure/product/repository/sequelize/product.model";
import ProductRepository from "../../../infrastructure/product/repository/sequelize/product.repository";
import CreateProductUseCase from "./create.product.usecase";

describe("Integration test create product use case", () => {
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

  it("creates and persists a product", async () => {
    const useCase = new CreateProductUseCase(new ProductRepository());

    const output = await useCase.execute({ name: "Product 1", price: 100 });
    const persisted = await ProductModel.findOne({
      where: { id: output.id },
    });

    expect(output).toEqual({ id: expect.any(String), name: "Product 1", price: 100 });
    expect(persisted.toJSON()).toEqual(output);
  });
});
