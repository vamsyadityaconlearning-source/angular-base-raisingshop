import { Component, OnInit } from "@angular/core";
import { HeaderService } from "../template/header/header.service";
import { Product } from "../product/product.model";
import { ProductService } from "../product/product.service";

@Component({
  selector: "app-purchase-product",
  templateUrl: "./purchase-product.component.html",
  styleUrls: ["./purchase-product.component.css"],
})
export class PurchaseProductComponent implements OnInit {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    headerService: HeaderService
  ) {
    headerService.headerData = {
      title: "Purchase Products",
      icon: "storefront",
      routeUrl: "",
    };
  }

  ngOnInit(): void {
    this.productService.read().subscribe((products) => {
      this.products = products;
    });
  }
}
