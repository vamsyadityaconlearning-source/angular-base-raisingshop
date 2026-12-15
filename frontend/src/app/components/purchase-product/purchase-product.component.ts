import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { HeaderService } from "../template/header/header.service";
import { Product } from "../product/product.model";
import { ProductService } from "../product/product.service";
import {
  PurchaseOrderService,
  PurchaseStatus,
  PurchaseType,
} from "../purchase-order.service";

@Component({
  selector: "app-purchase-product",
  templateUrl: "./purchase-product.component.html",
  styleUrls: ["./purchase-product.component.css"],
})
export class PurchaseProductComponent implements OnInit {
  products: Product[] = [];
  orderId = 0;
  type = PurchaseType.Product;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private purchaseOrderService: PurchaseOrderService,
    headerService: HeaderService
  ) {
    headerService.headerData = {
      title: "Purchase Products",
      icon: "storefront",
      routeUrl: "",
    };
  }

  ngOnInit(): void {
    const orderId = Number(this.route.snapshot.queryParamMap.get("orderId"));
    const order = this.purchaseOrderService.startOrResumeOrder(
      PurchaseType.Product,
      Number.isInteger(orderId) && orderId > 0 ? orderId : undefined
    );
    this.orderId = order.orderId;

    this.productService.read().subscribe((products) => {
      this.products = products;
    });
  }

  get status(): PurchaseStatus {
    const order = this.purchaseOrderService.getOrder(this.orderId);
    return order ? order.status : PurchaseStatus.Open;
  }
}
