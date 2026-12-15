import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import {
  PurchaseOrder,
  PurchaseOrderService,
  PurchaseStatus,
  PurchaseType,
} from "../purchase-order.service";

@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.css"],
})
export class DashboardComponent implements OnInit {
  orders: PurchaseOrder[] = [];
  selectedOrderId: number | null = null;

  constructor(
    private purchaseOrderService: PurchaseOrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.orders = this.purchaseOrderService.getOrders();
  }

  get selectedOrder(): PurchaseOrder | undefined {
    return this.orders.find(
      (order) => order.orderId === this.selectedOrderId
    );
  }

  get canCompletePurchase(): boolean {
    return (
      !!this.selectedOrder &&
      this.selectedOrder.status === PurchaseStatus.Open
    );
  }

  completePurchase(): void {
    const order = this.selectedOrder;
    if (!order || order.status !== PurchaseStatus.Open) {
      return;
    }

    const route =
      order.type === PurchaseType.IceCream
        ? "/purchase-ice-cream"
        : order.type === PurchaseType.AirTicket
          ? "/purchase-airlines-ticket"
          : order.type === PurchaseType.BusTicket
            ? "/purchase-bus-ticket"
            : order.type === PurchaseType.TrainTicket
              ? "/purchase-train-ticket"
              : order.type === PurchaseType.CruiseTicket
                ? "/purchase-cruise-ticket"
                : order.type === PurchaseType.HotelBooking
                  ? "/purchase-hotel-booking"
          : "/";
    this.router.navigate([route], {
      queryParams: { orderId: order.orderId },
    });
  }
}
