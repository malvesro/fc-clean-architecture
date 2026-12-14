import { app, sequelize } from "../express";
import request from "supertest";
import Product from "../../../domain/product/entity/product";
import ProductRepository from "../../product/repository/sequelize/product.repository";

describe("E2E test for product", () => {
  beforeEach(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("should list all products", async () => {
    const productRepository = new ProductRepository();
    await productRepository.create(new Product("product-1", "Product 1", 100));
    await productRepository.create(new Product("product-2", "Product 2", 200));

    const response = await request(app).get("/product");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      products: [
        { id: "product-1", name: "Product 1", price: 100 },
        { id: "product-2", name: "Product 2", price: 200 },
      ],
    });
  });
});
