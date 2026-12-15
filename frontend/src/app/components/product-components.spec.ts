import { ActivatedRoute, Router, convertToParamMap } from "@angular/router";
import { of } from "rxjs";
import { ProductCreateComponent } from "./product/product-create/product-create.component";
import { ProductUpdateComponent } from "./product/product-update/product-update.component";
import { ProductDeleteComponent } from "./product/product-delete/product-delete.component";
import { ProductReadComponent } from "./product/product-read/product-read.component";
import { ProductService } from "./product/product.service";
import { Product } from "./product/product.model";

function createRoute(id: string): ActivatedRoute {
  const route: ActivatedRoute = Object.create(ActivatedRoute.prototype);
  Object.defineProperty(route, "snapshot", {
    value: {
      paramMap: convertToParamMap({ id }),
    },
  });
  return route;
}

describe("ProductCreateComponent", () => {
  it("should create a product and cancel navigation", () => {
    const service = jasmine.createSpyObj<ProductService>(
      "ProductService",
      ["create", "showMessage"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    service.create.and.returnValue(
      of({ id: 1, name: "New Product", price: 10 })
    );
    const component = new ProductCreateComponent(service, router);

    component.createProduct();
    component.cancel();

    expect(service.create).toHaveBeenCalledWith(component.product);
    expect(service.showMessage).toHaveBeenCalledWith("Product created!");
    expect(router.navigate).toHaveBeenCalledWith(["/products"]);
  });
});

describe("ProductUpdateComponent", () => {
  it("should load and update a product", () => {
    const service = jasmine.createSpyObj<ProductService>(
      "ProductService",
      ["readById", "update", "showMessage"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    const product: Product = { id: 2, name: "Laptop", price: 700 };
    service.readById.and.returnValue(of(product));
    service.update.and.returnValue(of(product));
    const component = new ProductUpdateComponent(
      service,
      router,
      createRoute("2")
    );

    component.ngOnInit();
    component.updateProduct();

    expect(component.product).toEqual(product);
    expect(service.update).toHaveBeenCalledWith(product);
    expect(router.navigate).toHaveBeenCalledWith(["/products"]);
  });
});

describe("ProductDeleteComponent", () => {
  it("should load and delete a product", () => {
    const service = jasmine.createSpyObj<ProductService>(
      "ProductService",
      ["readById", "delete", "showMessage"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    const product: Product = { id: 3, name: "Phone", price: 500 };
    service.readById.and.returnValue(of(product));
    service.delete.and.returnValue(of({}));
    const component = new ProductDeleteComponent(
      service,
      router,
      createRoute("3")
    );

    component.ngOnInit();
    component.deleteProduct();

    expect(service.delete).toHaveBeenCalledWith(3);
    expect(service.showMessage).toHaveBeenCalledWith(
      "Product successfully deleted!"
    );
    expect(router.navigate).toHaveBeenCalledWith(["/products"]);
  });
});

describe("ProductReadComponent", () => {
  it("should load products", () => {
    const service = jasmine.createSpyObj<ProductService>(
      "ProductService",
      ["read"]
    );
    const products: Product[] = [
      { id: 1, name: "Pen", price: 5 },
    ];
    service.read.and.returnValue(of(products));
    const component = new ProductReadComponent(service);

    component.ngOnInit();

    expect(component.products).toEqual(products);
  });
});
