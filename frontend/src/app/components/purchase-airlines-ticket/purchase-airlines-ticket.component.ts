import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import {
  PurchaseOrderService,
  PurchaseStatus,
  PurchaseType,
} from "../purchase-order.service";
import { AirTicketService } from "./air-ticket.service";
import {
  AirRoute,
  AirTicketSearch,
  TripType,
} from "./air-ticket.models";

@Component({
  selector: "app-purchase-airlines-ticket",
  templateUrl: "./purchase-airlines-ticket.component.html",
  styleUrls: ["./purchase-airlines-ticket.component.css"],
})
export class PurchaseAirlinesTicketComponent implements OnInit {
  routes: AirRoute[] = [];
  originOptions: string[] = [];
  destinationOptions: string[] = [];
  search: AirTicketSearch = {
    origin: null,
    destination: null,
    date: null,
    tripType: null,
  };
  orderId = 0;
  type = PurchaseType.AirTicket;
  loadingRoutes = true;
  loadError = "";

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private airTicketService: AirTicketService,
    private purchaseOrderService: PurchaseOrderService
  ) {}

  ngOnInit(): void {
    const requestedOrderId = Number(
      this.route.snapshot.queryParamMap.get("orderId")
    );
    const order =
      Number.isInteger(requestedOrderId) && requestedOrderId > 0
        ? this.purchaseOrderService.startOrResumeOrder(
            PurchaseType.AirTicket,
            requestedOrderId
          )
        : this.purchaseOrderService.startOrResumeOpenOrder(
            PurchaseType.AirTicket
          );

    this.orderId = order.orderId;
    this.airTicketService.setActiveOrderId(order.orderId);

    const savedSearch = this.airTicketService.getSearch();
    if (savedSearch) {
      this.search = savedSearch;
    }

    this.airTicketService.loadRoutes().subscribe(
      (routes) => {
        this.routes = routes;
        this.originOptions = Array.from(
          new Set(routes.map((airRoute) => airRoute.origin))
        );
        this.destinationOptions = Array.from(
          new Set(routes.map((airRoute) => airRoute.destination))
        );
        this.loadingRoutes = false;
      },
      () => {
        this.loadError = "Unable to load air routes.";
        this.loadingRoutes = false;
      }
    );
  }

  get status(): PurchaseStatus {
    const order = this.purchaseOrderService.getOrder(this.orderId);
    return order ? order.status : PurchaseStatus.Open;
  }

  get canSearch(): boolean {
    return (
      !!this.search.origin &&
      !!this.search.destination &&
      !!this.search.date &&
      !!this.search.tripType
    );
  }

  selectTripType(tripType: TripType): void {
    this.search.tripType = tripType;
  }

  searchFlights(): void {
    if (!this.canSearch) {
      return;
    }

    const selectedRoute =
      this.routes.find(
        (airRoute) =>
          airRoute.origin === this.search.origin &&
          airRoute.destination === this.search.destination
      ) || null;

    this.airTicketService.setSearch(this.search, selectedRoute);
    this.router.navigate(["/display-air-lines"], {
      queryParams: { orderId: this.orderId },
    });
  }
}
