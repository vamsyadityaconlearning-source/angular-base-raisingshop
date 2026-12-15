import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { PassengerDetails } from "./air-ticket.models";
import { AirTicketService } from "./air-ticket.service";

@Component({
  selector: "app-enter-passenger-details",
  templateUrl: "./enter-passenger-details.component.html",
  styleUrls: ["./enter-passenger-details.component.css"],
})
export class EnterPassengerDetailsComponent implements OnInit {
  passenger: PassengerDetails = {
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
    private airTicketService: AirTicketService
  ) {}

  ngOnInit(): void {
    this.orderId = Number(this.route.snapshot.queryParamMap.get("orderId"));
    const savedPassenger = this.airTicketService.getPassengerDetails();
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

    this.airTicketService.setPassengerDetails(this.passenger);
    this.router.navigate(["/finalize-air-ticket-purchase"], {
      queryParams: { orderId: this.orderId },
    });
  }
}
