import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { AirFlight, AirRoute, AirTicketSearch } from "./air-ticket.models";
import { AirTicketService } from "./air-ticket.service";

@Component({
  selector: "app-display-air-lines",
  templateUrl: "./display-air-lines.component.html",
  styleUrls: ["./display-air-lines.component.css"],
})
export class DisplayAirLinesComponent implements OnInit {
  search: AirTicketSearch | null = null;
  route: AirRoute | null = null;
  orderId = 0;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private airTicketService: AirTicketService
  ) {}

  ngOnInit(): void {
    this.search = this.airTicketService.getSearch();
    this.route = this.airTicketService.getSelectedRoute();
    this.orderId = Number(
      this.activatedRoute.snapshot.queryParamMap.get("orderId")
    );

    if (!this.search) {
      this.router.navigate(["/purchase-airlines-ticket"]);
    }
  }

  get flights(): AirFlight[] {
    return this.route ? this.route.flights : [];
  }

  getFlightPrice(flight: AirFlight): number {
    return this.search && this.search.tripType === "Two Way"
      ? flight.price * 2
      : flight.price;
  }

  editSearch(): void {
    this.router.navigate(["/purchase-airlines-ticket"], {
      queryParams: { orderId: this.orderId },
    });
  }

  selectFlight(flight: AirFlight): void {
    this.airTicketService.setSelectedFlight(flight);
    this.router.navigate(["/enter-passenger-details"], {
      queryParams: { orderId: this.orderId },
    });
  }
}
