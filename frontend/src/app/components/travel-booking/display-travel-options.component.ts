import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import {
  TravelContext,
  TravelOption,
  TravelRoute,
  TravelSearch,
} from "./travel-booking.models";
import { TravelBookingService } from "./travel-booking.service";

@Component({
  selector: "app-display-travel-options",
  templateUrl: "./display-travel-options.component.html",
  styleUrls: ["./display-travel-options.component.css"],
})
export class DisplayTravelOptionsComponent implements OnInit {
  context: TravelContext | null = null;
  search: TravelSearch | null = null;
  route: TravelRoute | null = null;
  orderId = 0;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private travelBookingService: TravelBookingService
  ) {}

  ngOnInit(): void {
    this.context = this.travelBookingService.getContext();
    this.search = this.travelBookingService.getSearch();
    this.route = this.travelBookingService.getSelectedRoute();
    this.orderId = Number(
      this.activatedRoute.snapshot.queryParamMap.get("orderId")
    );

    if (!this.context || !this.search) {
      this.router.navigate(["/"]);
    }
  }

  get options(): TravelOption[] {
    return this.route ? this.route.options : [];
  }

  getOptionPrice(option: TravelOption): number {
    return this.search &&
      (this.search.tripType === "Two Way" ||
        this.search.tripType === "Two Stay")
      ? option.price * 2
      : option.price;
  }

  editSearch(): void {
    if (!this.context) {
      return;
    }
    this.router.navigate([this.context.routePath], {
      queryParams: { orderId: this.orderId },
    });
  }

  selectOption(option: TravelOption): void {
    this.travelBookingService.setSelectedOption(option);
    this.router.navigate(["/enter-travel-passenger-details"], {
      queryParams: { orderId: this.orderId },
    });
  }
}
