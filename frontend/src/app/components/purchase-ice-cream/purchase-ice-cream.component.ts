import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { IceCreamApplicationService } from "./application.service";
import { PurchaseDetails } from "./purchase-ice-cream.models";
import {
  PurchaseOrderService,
  PurchaseStatus,
  PurchaseType,
} from "../purchase-order.service";

@Component({
  selector: "app-purchase-ice-cream",
  templateUrl: "./purchase-ice-cream.component.html",
  styleUrls: ["./purchase-ice-cream.component.css"],
})
export class PurchaseIceCreamComponent implements OnInit {
  content: { [key: string]: string };
  purchaseDetails: PurchaseDetails;
  orderId = 0;
  type = PurchaseType.IceCream;

  constructor(
    private route: ActivatedRoute,
    private applicationService: IceCreamApplicationService,
    private purchaseOrderService: PurchaseOrderService
  ) {
    this.content = this.applicationService.getContent();
    this.purchaseDetails = new PurchaseDetails();
    this.applicationService.setPurchaseDetails(this.purchaseDetails);
    this.route.data.subscribe(() => {
      this.content = this.applicationService.getContent();
    });
  }

  ngOnInit(): void {
    const orderId = Number(this.route.snapshot.queryParamMap.get("orderId"));
    const order = this.purchaseOrderService.startOrResumeOrder(
      PurchaseType.IceCream,
      Number.isInteger(orderId) && orderId > 0 ? orderId : undefined
    );
    this.orderId = order.orderId;
    this.applicationService.setActiveOrderId(order.orderId);
  }

  get status(): PurchaseStatus {
    const order = this.purchaseOrderService.getOrder(this.orderId);
    return order ? order.status : PurchaseStatus.Open;
  }
}
