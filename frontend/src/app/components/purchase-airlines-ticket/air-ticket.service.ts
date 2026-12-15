import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import {
  AirFlight,
  AirRoute,
  AirTicketSearch,
  PassengerDetails,
} from "./air-ticket.models";

@Injectable({ providedIn: "root" })
export class AirTicketService {
  private search: AirTicketSearch | null = null;
  private selectedRoute: AirRoute | null = null;
  private selectedFlight: AirFlight | null = null;
  private passengerDetails: PassengerDetails | null = null;
  private activeOrderId: number | null = null;

  constructor(private http: HttpClient) {}

  loadRoutes(): Observable<AirRoute[]> {
    return this.http.get<AirRoute[]>("http://localhost:3000/airRoutes");
  }

  setSearch(search: AirTicketSearch, route: AirRoute | null): void {
    this.search = search;
    this.selectedRoute = route;
  }

  getSearch(): AirTicketSearch | null {
    return this.search;
  }

  getSelectedRoute(): AirRoute | null {
    return this.selectedRoute;
  }

  setSelectedFlight(flight: AirFlight): void {
    this.selectedFlight = flight;
  }

  getSelectedFlight(): AirFlight | null {
    return this.selectedFlight;
  }

  setPassengerDetails(details: PassengerDetails): void {
    this.passengerDetails = details;
  }

  getPassengerDetails(): PassengerDetails | null {
    return this.passengerDetails;
  }

  setActiveOrderId(orderId: number): void {
    this.activeOrderId = orderId;
  }

  getActiveOrderId(): number | null {
    return this.activeOrderId;
  }

  clearPurchase(): void {
    this.search = null;
    this.selectedRoute = null;
    this.selectedFlight = null;
    this.passengerDetails = null;
    this.activeOrderId = null;
  }
}
