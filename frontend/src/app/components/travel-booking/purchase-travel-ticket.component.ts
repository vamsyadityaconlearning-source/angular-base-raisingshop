import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import {
  PurchaseOrderService,
  PurchaseStatus,
  PurchaseType,
} from "../purchase-order.service";
import {
  TravelContext,
  TravelRoute,
  TravelSearch,
  TravelTripType,
} from "./travel-booking.models";
import { TravelBookingService } from "./travel-booking.service";

@Component({
  selector: "app-purchase-travel-ticket",
  templateUrl: "./purchase-travel-ticket.component.html",
  styleUrls: ["./purchase-travel-ticket.component.css"],
})
export class PurchaseTravelTicketComponent implements OnInit {
  context: TravelContext | null = null;
  routes: TravelRoute[] = [];
  originOptions: string[] = [];
  destinationOptions: string[] = [];
  search: TravelSearch = {
    origin: null,
    destination: null,
    date: null,
    tripType: null,
  };
  orderId = 0;
  purchaseType: PurchaseType | null = null;
  loadingRoutes = true;
  loadError = "";

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private travelBookingService: TravelBookingService,
    private purchaseOrderService: PurchaseOrderService
  ) {}

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.context = {
        bookingType: data.bookingType,
        dataKey: data.dataKey,
        label: data.label,
        routePath: data.routePath,
        isHotel: data.isHotel,
      };
      this.purchaseType = data.purchaseType;
      this.travelBookingService.setContext(this.context);
      this.initializeOrder();
      this.restoreSearch();
      this.loadRoutes();
    });
  }

  private initializeOrder(): void {
    if (!this.purchaseType) {
      return;
    }

    const requestedOrderId = Number(
      this.route.snapshot.queryParamMap.get("orderId")
    );
    const order =
      Number.isInteger(requestedOrderId) && requestedOrderId > 0
        ? this.purchaseOrderService.startOrResumeOrder(
            this.purchaseType,
            requestedOrderId
          )
        : this.purchaseOrderService.startOrResumeOpenOrder(
            this.purchaseType
          );

    this.orderId = order.orderId;
    this.travelBookingService.setActiveOrderId(order.orderId);
  }

  private restoreSearch(): void {
    const savedSearch = this.travelBookingService.getSearch();
    if (savedSearch) {
      this.search = savedSearch;
    }
  }

  private loadRoutes(): void {
    if (!this.context) {
      return;
    }

    this.loadingRoutes = true;
    this.travelBookingService.loadRoutes(this.context.dataKey).subscribe(
      (routes) => {
        this.routes = routes;
        this.originOptions = Array.from(
          new Set(routes.map((travelRoute) => travelRoute.origin))
        );
        this.destinationOptions = Array.from(
          new Set(
            routes
              .map((travelRoute) => travelRoute.destination)
              .filter((destination): destination is string => !!destination)
          )
        );
        this.loadingRoutes = false;
      },
      () => {
        this.loadError = "Unable to load travel options.";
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
      (!!this.context && this.context.isHotel
        ? true
        : !!this.search.destination) &&
      !!this.search.date &&
      !!this.search.tripType
    );
  }

  selectTripType(tripType: TravelTripType): void {
    this.search.tripType = tripType;
  }

  searchOptions(): void {
    if (!this.canSearch) {
      return;
    }

    const selectedRoute =
      this.routes.find(
        (travelRoute) =>
          travelRoute.origin === this.search.origin &&
          (this.context && this.context.isHotel
            ? true
            : travelRoute.destination === this.search.destination)
      ) || null;

    this.travelBookingService.setSearch(this.search, selectedRoute);
    this.router.navigate(["/display-travel-options"], {
      queryParams: { orderId: this.orderId },
    });
  }
}
