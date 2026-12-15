import { Component, OnDestroy, OnInit } from "@angular/core";
import { Subscription } from "rxjs";
import { IceCreamApplicationService } from "./application.service";
import { PurchaseOrderService } from "../purchase-order.service";
import {
  IceCreamConfig,
  PaymentDetails,
  PurchaseDetails,
} from "./purchase-ice-cream.models";

@Component({
  selector: "app-ice-cream-payment",
  templateUrl: "./ice-cream-payment.component.html",
  styleUrls: ["./ice-cream-payment.component.css"],
})
export class IceCreamPaymentComponent implements OnInit, OnDestroy {
  content: { [key: string]: string };
  config: IceCreamConfig;
  purchaseDetails: PurchaseDetails;
  response = false;
  error = false;
  submitting = false;
  private submissionTimer?: number;
  private submission?: Subscription;

  constructor(
    private applicationService: IceCreamApplicationService,
    private purchaseOrderService: PurchaseOrderService
  ) {
    this.content = applicationService.getContent();
    this.config = applicationService.getConfig();
    this.purchaseDetails = applicationService.getPurchaseDetails();
  }

  ngOnInit(): void {
    if (this.purchaseDetails.base) {
      this.calculatePayment();
    }
  }

  ngOnDestroy(): void {
    if (this.submissionTimer !== undefined) {
      window.clearTimeout(this.submissionTimer);
    }
    this.submission?.unsubscribe();
  }

  calculatePayment(): void {
    const baseCost = this.config.iceCreamBaseCosts[this.purchaseDetails.base || ""];
    const scoopCost = this.purchaseDetails.flavours.reduce(
      (total, flavour) =>
        total + (this.config.iceCreamScoopCosts[String(flavour.numberOfScoops)] || 0),
      0
    );
    this.purchaseDetails.paymentAmount = baseCost + scoopCost;
  }

  submitPayment(): void {
    if (this.submitting || !this.purchaseDetails.base || this.purchaseDetails.userName === null) {
      return;
    }
    this.submitting = true;
    this.error = false;

    const details: PaymentDetails = {
      base: this.purchaseDetails.base,
      paymentAmount: this.purchaseDetails.paymentAmount,
      flavours: this.purchaseDetails.flavours.reduce(
        (all: string[], flavour) =>
          all.concat(new Array(flavour.numberOfScoops).fill(flavour.flavour)),
        []
      ),
      userSeqNum: this.purchaseDetails.userName,
    };

    this.submissionTimer = window.setTimeout(() => {
      this.submissionTimer = undefined;
      this.submission = this.applicationService.submitPayment(details).subscribe(
        () => {
          this.response = true;
          this.submitting = false;
          const orderId = this.applicationService.getActiveOrderId();
          if (orderId !== undefined) {
            this.purchaseOrderService.completeOrder(orderId);
          }
        },
        () => {
          this.error = true;
          this.submitting = false;
        }
      );
    }, 2000);
  }
}
