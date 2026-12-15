import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import {
  TravelContext,
  TravelPassengerDetails,
  TravelRoute,
  TravelSearch,
  TravelOption,
} from "./travel-booking.models";

@Injectable({ providedIn: "root" })
export class TravelBookingService {
  private context: TravelContext | null = null;
  private search: TravelSearch | null = null;
  private selectedRoute: TravelRoute | null = null;
  private selectedOption: TravelOption | null = null;
  private passengerDetails: TravelPassengerDetails | null = null;
  private activeOrderId: number | null = null;

  constructor(private http: HttpClient) {}

  loadRoutes(dataKey: string): Observable<TravelRoute[]> {
    return this.http.get<TravelRoute[]>(`http://localhost:3000/${dataKey}`);
  }

  setContext(context: TravelContext): void {
    if (this.context && this.context.bookingType !== context.bookingType) {
      this.search = null;
      this.selectedRoute = null;
      this.selectedOption = null;
      this.passengerDetails = null;
      this.activeOrderId = null;
    }
    this.context = context;
  }

  getContext(): TravelContext | null {
    return this.context;
  }

  setSearch(search: TravelSearch, route: TravelRoute | null): void {
    this.search = search;
    this.selectedRoute = route;
  }

  getSearch(): TravelSearch | null {
    return this.search;
  }

  getSelectedRoute(): TravelRoute | null {
    return this.selectedRoute;
  }

  setSelectedOption(option: TravelOption): void {
    this.selectedOption = option;
  }

  getSelectedOption(): TravelOption | null {
    return this.selectedOption;
  }

  setPassengerDetails(details: TravelPassengerDetails): void {
    this.passengerDetails = details;
  }

  getPassengerDetails(): TravelPassengerDetails | null {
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
    this.selectedOption = null;
    this.passengerDetails = null;
    this.activeOrderId = null;
  }
}
