import Product from "./product";
import NotificationError from "../../@shared/notification/notification.error";

describe("Product unit tests", () => {
  it("should include an id validation error in the notification", () => {
    expect(() => new Product("", "Product 1", 100)).toThrowError(
      "product: Id is required"
    );
  });

  it("should include a name validation error in the notification", () => {
    expect(() => new Product("123", "", 100)).toThrowError(
      "product: Name is required"
    );
  });

  it("should include a price validation error in the notification", () => {
    expect(() => new Product("123", "Name", -1)).toThrowError(
      "product: Price must be greater than zero"
    );
  });

  it("should accept a price of zero", () => {
    const product = new Product("123", "Name", 0);

    expect(product.price).toBe(0);
    expect(product.notification.hasErrors()).toBe(false);
  });

  it("should collect multiple validation errors before throwing", () => {
    let thrownError: unknown;

    try {
      new Product("123", "", -1);
    } catch (error) {
      thrownError = error;
    }

    expect(thrownError).toBeInstanceOf(NotificationError);
    expect((thrownError as NotificationError).errors).toEqual([
      { context: "product", message: "Name is required" },
      { context: "product", message: "Price must be greater than zero" },
    ]);
  });

  it("should change name", () => {
    const product = new Product("123", "Product 1", 100);
    product.changeName("Product 2");
    expect(product.name).toBe("Product 2");
  });

  it("should change price", () => {
    const product = new Product("123", "Product 1", 100);
    product.changePrice(150);
    expect(product.price).toBe(150);
  });

  it("should track all current validation errors after changes", () => {
    const product = new Product("123", "Product 1", 100);

    product.changeName("");
    product.changePrice(-1);

    expect(product.notification.getErrors()).toEqual([
      { context: "product", message: "Name is required" },
      { context: "product", message: "Price must be greater than zero" },
    ]);

    product.changeName("Product 2");
    product.changePrice(100);

    expect(product.notification.hasErrors()).toBe(false);
    expect(product.notification.getErrors()).toEqual([]);
  });
});
