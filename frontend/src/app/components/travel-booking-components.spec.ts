import { ActivatedRoute, Router, convertToParamMap } from "@angular/router";
import { of } from "rxjs";
import { PurchaseTravelTicketComponent } from "./travel-booking/purchase-travel-ticket.component";
import { DisplayTravelOptionsComponent } from "./travel-booking/display-travel-options.component";
import { EnterTravelPassengerDetailsComponent } from "./travel-booking/enter-travel-passenger-details.component";
import { FinalizeTravelPurchaseComponent } from "./travel-booking/finalize-travel-purchase.component";
import { TravelBookingService } from "./travel-booking/travel-booking.service";
import {
  TravelContext,
  TravelOption,
  TravelPassengerDetails,
  TravelRoute,
  TravelSearch,
} from "./travel-booking/travel-booking.models";
import {
  PurchaseOrder,
  PurchaseOrderService,
  PurchaseStatus,
  PurchaseType,
} from "./purchase-order.service";

function createRoute(
  data: { [key: string]: any },
  queryParams: { [key: string]: string } = {}
): ActivatedRoute {
  const route: ActivatedRoute = Object.create(ActivatedRoute.prototype);
  Object.defineProperty(route, "snapshot", {
    value: {
      queryParamMap: convertToParamMap(queryParams),
    },
  });
  Object.defineProperty(route, "data", { value: of(data) });
  return route;
}

const context: TravelContext = {
  bookingType: "hotel",
  dataKey: "hotelBookings",
  label: "Purchase Hotel Bookings",
  routePath: "/purchase-hotel-booking",
  isHotel: true,
};

const search: TravelSearch = {
  origin: "Miami",
  destination: null,
  date: new Date("2026-12-20"),
  tripType: "Two Stay",
};

const option: TravelOption = {
  code: "HOT200",
  name: "Ocean View Hotel",
  duration: 1,
  durationUnit: "night",
  price: 220,
};

const routeData: TravelRoute = {
  id: 2,
  origin: "Miami",
  options: [option],
};

describe("PurchaseTravelTicketComponent", () => {
  it("should load hotel routes and search for options", () => {
    const service = jasmine.createSpyObj<TravelBookingService>(
      "TravelBookingService",
      [
        "setContext",
        "setActiveOrderId",
        "getSearch",
        "loadRoutes",
        "setSearch",
      ]
    );
    const orderService = jasmine.createSpyObj<PurchaseOrderService>(
      "PurchaseOrderService",
      ["startOrResumeOpenOrder", "getOrder"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    const order: PurchaseOrder = {
      orderId: 14,
      status: PurchaseStatus.Open,
      type: PurchaseType.HotelBooking,
    };
    service.getSearch.and.returnValue(null);
    service.loadRoutes.and.returnValue(of([routeData]));
    orderService.startOrResumeOpenOrder.and.returnValue(order);
    orderService.getOrder.and.returnValue(order);
    const component = new PurchaseTravelTicketComponent(
      createRoute({
        bookingType: "hotel",
        dataKey: "hotelBookings",
        label: "Purchase Hotel Bookings",
        routePath: "/purchase-hotel-booking",
        isHotel: true,
        purchaseType: PurchaseType.HotelBooking,
      }),
      router,
      service,
      orderService
    );

    component.ngOnInit();
    component.search.origin = "Miami";
    component.search.date = new Date("2026-12-20");
    component.search.tripType = "Two Stay";
    component.searchOptions();

    expect(component.originOptions).toEqual(["Miami"]);
    expect(component.status).toBe(PurchaseStatus.Open);
    expect(service.setSearch).toHaveBeenCalledWith(component.search, routeData);
    expect(router.navigate).toHaveBeenCalledWith(
      ["/display-travel-options"],
      { queryParams: { orderId: 14 } }
    );
  });
});

describe("DisplayTravelOptionsComponent", () => {
  it("should calculate doubled stay price and select an option", () => {
    const service = jasmine.createSpyObj<TravelBookingService>(
      "TravelBookingService",
      ["getContext", "getSearch", "getSelectedRoute", "setSelectedOption"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    service.getContext.and.returnValue(context);
    service.getSearch.and.returnValue(search);
    service.getSelectedRoute.and.returnValue(routeData);
    const component = new DisplayTravelOptionsComponent(
      createRoute({}, { orderId: "14" }),
      router,
      service
    );

    component.ngOnInit();
    component.selectOption(option);

    expect(component.getOptionPrice(option)).toBe(440);
    expect(service.setSelectedOption).toHaveBeenCalledWith(option);
    expect(router.navigate).toHaveBeenCalledWith(
      ["/enter-travel-passenger-details"],
      { queryParams: { orderId: 14 } }
    );
  });
});

describe("EnterTravelPassengerDetailsComponent", () => {
  it("should require all fields and submit passenger details", () => {
    const service = jasmine.createSpyObj<TravelBookingService>(
      "TravelBookingService",
      ["getPassengerDetails", "setPassengerDetails"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    service.getPassengerDetails.and.returnValue(null);
    const component = new EnterTravelPassengerDetailsComponent(
      createRoute({}, { orderId: "14" }),
      router,
      service
    );

    component.ngOnInit();
    component.passenger = {
      firstName: "Sam",
      lastName: "Smith",
      middleName: "Lee",
      travelCard: "CARD123",
      numberOfBaggages: 1,
    };
    component.submitPassengerDetails();

    expect(component.canSubmit).toBe(true);
    expect(service.setPassengerDetails).toHaveBeenCalledWith(
      component.passenger
    );
    expect(router.navigate).toHaveBeenCalledWith(
      ["/finalize-travel-purchase"],
      { queryParams: { orderId: 14 } }
    );
  });
});

describe("FinalizeTravelPurchaseComponent", () => {
  let clockInstalled = false;

  beforeEach(() => {
    jasmine.clock().install();
    clockInstalled = true;
  });

  afterEach(() => {
    if (clockInstalled) {
      jasmine.clock().uninstall();
      clockInstalled = false;
    }
  });

  it("should complete a hotel booking after the loader delay", () => {
    const passenger: TravelPassengerDetails = {
      firstName: "Sam",
      lastName: "Smith",
      middleName: "Lee",
      travelCard: "CARD123",
      numberOfBaggages: 1,
    };
    const service = jasmine.createSpyObj<TravelBookingService>(
      "TravelBookingService",
      [
        "getContext",
        "getSearch",
        "getPassengerDetails",
        "getSelectedOption",
        "getActiveOrderId",
        "clearPurchase",
      ]
    );
    const orderService = jasmine.createSpyObj<PurchaseOrderService>(
      "PurchaseOrderService",
      ["completeOrder"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    service.getContext.and.returnValue(context);
    service.getSearch.and.returnValue(search);
    service.getPassengerDetails.and.returnValue(passenger);
    service.getSelectedOption.and.returnValue(option);
    service.getActiveOrderId.and.returnValue(14);
    const component = new FinalizeTravelPurchaseComponent(
      router,
      service,
      orderService
    );

    component.ngOnInit();
    component.purchase();
    jasmine.clock().tick(2000);
    jasmine.clock().tick(1000);

    expect(component.totalPrice).toBe(440);
    expect(component.purchaseComplete).toBe(true);
    expect(orderService.completeOrder).toHaveBeenCalledWith(14);
    expect(service.clearPurchase).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith([
      "/purchase-hotel-booking",
    ]);
  });
});
