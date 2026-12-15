export interface TravelOption {
  code: string;
  name: string;
  duration: number;
  durationUnit: string;
  price: number;
  departureTime?: string;
  details?: string;
}

export interface TravelRoute {
  id: number;
  origin: string;
  destination?: string;
  options: TravelOption[];
}

export type TravelTripType =
  | "One Way"
  | "Two Way"
  | "One Stay"
  | "Two Stay";

export interface TravelSearch {
  origin: string | null;
  destination: string | null;
  date: Date | null;
  tripType: TravelTripType | null;
}

export interface TravelPassengerDetails {
  firstName: string;
  lastName: string;
  middleName: string;
  travelCard: string;
  numberOfBaggages: number | null;
}

export interface TravelContext {
  bookingType: "bus" | "train" | "cruise" | "hotel";
  dataKey: string;
  label: string;
  routePath: string;
  isHotel: boolean;
}
