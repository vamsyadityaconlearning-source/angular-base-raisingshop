import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { PurchaseOrderService } from "../purchase-order.service";
import {
  TravelContext,
  TravelOption,
  TravelPassengerDetails,
  TravelSearch,
} from "./travel-booking.models";
import { TravelBookingService } from "./travel-booking.service";

@Component({
  selector: "app-finalize-travel-purchase",
  templateUrl: "./finalize-travel-purchase.component.html",
  styleUrls: ["./finalize-travel-purchase.component.css"],
})
export class FinalizeTravelPurchaseComponent implements OnInit, OnDestroy {
  context: TravelContext | null = null;
  search: TravelSearch | null = null;
  passenger: TravelPassengerDetails | null = null;
  option: TravelOption | null = null;
  purchasing = false;
  purchaseComplete = false;
  private purchaseTimer?: number;
  private navigationTimer?: number;

  constructor(
    private router: Router,
    private travelBookingService: TravelBookingService,
    private purchaseOrderService: PurchaseOrderService
  ) {}

  ngOnInit(): void {
    this.context = this.travelBookingService.getContext();
    this.search = this.travelBookingService.getSearch();
    this.passenger = this.travelBookingService.getPassengerDetails();
    this.option = this.travelBookingService.getSelectedOption();
  }

  ngOnDestroy(): void {
    if (this.purchaseTimer !== undefined) {
      window.clearTimeout(this.purchaseTimer);
    }
    if (this.navigationTimer !== undefined) {
      window.clearTimeout(this.navigationTimer);
    }
  }

  get totalPrice(): number {
    if (!this.option) {
      return 0;
    }
    return this.search &&
      (this.search.tripType === "Two Way" ||
        this.search.tripType === "Two Stay")
      ? this.option.price * 2
      : this.option.price;
  }

  purchase(): void {
    if (
      this.purchasing ||
      !this.context ||
      !this.search ||
      !this.passenger ||
      !this.option
    ) {
      return;
    }

    this.purchasing = true;
    this.purchaseTimer = window.setTimeout(() => {
      const orderId = this.travelBookingService.getActiveOrderId();
      if (orderId !== null) {
        this.purchaseOrderService.completeOrder(orderId);
      }
      this.purchasing = false;
      this.purchaseComplete = true;
      this.travelBookingService.clearPurchase();
      this.navigationTimer = window.setTimeout(() => {
        this.router.navigate([this.context ? this.context.routePath : "/"]);
      }, 1000);
    }, 2000);
  }
}
