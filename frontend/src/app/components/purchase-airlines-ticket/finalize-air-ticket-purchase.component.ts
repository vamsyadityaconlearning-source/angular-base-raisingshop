import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { PurchaseOrderService } from "../purchase-order.service";
import {
  AirFlight,
  AirTicketSearch,
  PassengerDetails,
} from "./air-ticket.models";
import { AirTicketService } from "./air-ticket.service";

@Component({
  selector: "app-finalize-air-ticket-purchase",
  templateUrl: "./finalize-air-ticket-purchase.component.html",
  styleUrls: ["./finalize-air-ticket-purchase.component.css"],
})
export class FinalizeAirTicketPurchaseComponent implements OnInit, OnDestroy {
  search: AirTicketSearch | null = null;
  passenger: PassengerDetails | null = null;
  flight: AirFlight | null = null;
  purchasing = false;
  purchaseComplete = false;
  private purchaseTimer?: number;
  private navigationTimer?: number;

  constructor(
    private router: Router,
    private airTicketService: AirTicketService,
    private purchaseOrderService: PurchaseOrderService
  ) {}

  ngOnInit(): void {
    this.search = this.airTicketService.getSearch();
    this.passenger = this.airTicketService.getPassengerDetails();
    this.flight = this.airTicketService.getSelectedFlight();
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
    if (!this.flight) {
      return 0;
    }
    return this.search && this.search.tripType === "Two Way"
      ? this.flight.price * 2
      : this.flight.price;
  }

  purchase(): void {
    if (this.purchasing || !this.search || !this.passenger || !this.flight) {
      return;
    }

    this.purchasing = true;
    this.purchaseTimer = window.setTimeout(() => {
      const orderId = this.airTicketService.getActiveOrderId();
      if (orderId !== null) {
        this.purchaseOrderService.completeOrder(orderId);
      }
      this.purchasing = false;
      this.purchaseComplete = true;
      this.airTicketService.clearPurchase();
      this.navigationTimer = window.setTimeout(() => {
        this.router.navigate(["/purchase-airlines-ticket"]);
      }, 1000);
    }, 2000);
  }
}
