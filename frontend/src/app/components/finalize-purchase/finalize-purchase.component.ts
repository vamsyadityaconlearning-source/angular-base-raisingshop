import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { HeaderService } from "../template/header/header.service";
import { Product } from "../product/product.model";
import { ProductService } from "../product/product.service";
import { PurchaseOrderService } from "../purchase-order.service";

@Component({
  selector: "app-finalize-purchase",
  templateUrl: "./finalize-purchase.component.html",
  styleUrls: ["./finalize-purchase.component.css"],
})
export class FinalizePurchaseComponent implements OnDestroy, OnInit {
  product: Product | null = null;
  quantity = 1;
  isSubmitting = false;
  private submissionTimer: number | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private purchaseOrderService: PurchaseOrderService,
    headerService: HeaderService
  ) {
    headerService.headerData = {
      title: "Finalize Purchase",
      icon: "shopping_cart",
      routeUrl: "",
    };
  }

  ngOnInit(): void {
    const productId = Number(this.route.snapshot.paramMap.get("id"));
    if (!Number.isInteger(productId) || productId < 1) {
      this.productService.showMessage("Invalid product selected.", true);
      this.router.navigate(["/"]);
      return;
    }

    this.productService.readById(productId).subscribe((product) => {
      this.product = product;
    });
  }

  ngOnDestroy(): void {
    if (this.submissionTimer !== undefined) {
      window.clearTimeout(this.submissionTimer);
    }
  }

  get totalPrice(): number {
    return this.product ? Number(this.product.price) * this.quantity : 0;
  }

  updateQuantity(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.value === "") {
      return;
    }

    const quantity = Number(input.value);
    if (Number.isInteger(quantity) && quantity > 0) {
      this.quantity = quantity;
    } else {
      input.value = String(this.quantity);
    }
  }

  submitPurchase(): void {
    if (!this.product || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.submissionTimer = window.setTimeout(() => {
      const orderId = Number(
        this.route.snapshot.queryParamMap.get("orderId")
      );
      if (Number.isInteger(orderId) && orderId > 0) {
        this.purchaseOrderService.completeOrder(orderId);
      }
      this.productService.showMessage("Purchase completed successfully!");
      this.router.navigate(["/"]);
    }, 2000);
  }
}
