import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TravelPassengerDetails } from "./travel-booking.models";
import { TravelBookingService } from "./travel-booking.service";

@Component({
  selector: "app-enter-travel-passenger-details",
  templateUrl: "./enter-travel-passenger-details.component.html",
  styleUrls: ["./enter-travel-passenger-details.component.css"],
})
export class EnterTravelPassengerDetailsComponent implements OnInit {
  passenger: TravelPassengerDetails = {
    firstName: "",
    lastName: "",
    middleName: "",
    travelCard: "",
    numberOfBaggages: null,
  };
  orderId = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private travelBookingService: TravelBookingService
  ) {}

  ngOnInit(): void {
    this.orderId = Number(this.route.snapshot.queryParamMap.get("orderId"));
    const savedPassenger = this.travelBookingService.getPassengerDetails();
    if (savedPassenger) {
      this.passenger = savedPassenger;
    }
  }

  get canSubmit(): boolean {
    return (
      !!this.passenger.firstName.trim() &&
      !!this.passenger.lastName.trim() &&
      !!this.passenger.middleName.trim() &&
      !!this.passenger.travelCard.trim() &&
      this.passenger.numberOfBaggages !== null
    );
  }

  submitPassengerDetails(): void {
    if (!this.canSubmit) {
      return;
    }

    this.travelBookingService.setPassengerDetails(this.passenger);
    this.router.navigate(["/finalize-travel-purchase"], {
      queryParams: { orderId: this.orderId },
    });
  }
}
