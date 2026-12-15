export interface AirFlight {
  flightNumber: string;
  durationInHours: number;
  departureTime: string;
  airline: string;
  price: number;
}

export interface AirRoute {
  id: number;
  origin: string;
  destination: string;
  distance: number;
  flights: AirFlight[];
}

export type TripType = "One Way" | "Two Way";

export interface AirTicketSearch {
  origin: string | null;
  destination: string | null;
  date: Date | null;
  tripType: TripType | null;
}

export interface PassengerDetails {
  firstName: string;
  lastName: string;
  middleName: string;
  travelCard: string;
  numberOfBaggages: number | null;
}
