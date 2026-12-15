import { ActivatedRoute, Router, convertToParamMap } from "@angular/router";
import { of } from "rxjs";
import { PurchaseAirlinesTicketComponent } from "./purchase-airlines-ticket/purchase-airlines-ticket.component";
import { DisplayAirLinesComponent } from "./purchase-airlines-ticket/display-air-lines.component";
import { EnterPassengerDetailsComponent } from "./purchase-airlines-ticket/enter-passenger-details.component";
import { FinalizeAirTicketPurchaseComponent } from "./purchase-airlines-ticket/finalize-air-ticket-purchase.component";
import { AirTicketService } from "./purchase-airlines-ticket/air-ticket.service";
import {
  AirFlight,
  AirRoute,
  AirTicketSearch,
  PassengerDetails,
} from "./purchase-airlines-ticket/air-ticket.models";
import {
  PurchaseOrder,
  PurchaseOrderService,
  PurchaseStatus,
  PurchaseType,
} from "./purchase-order.service";

function createRoute(queryParams: { [key: string]: string }): ActivatedRoute {
  const route: ActivatedRoute = Object.create(ActivatedRoute.prototype);
  Object.defineProperty(route, "snapshot", {
    value: {
      queryParamMap: convertToParamMap(queryParams),
    },
  });
  return route;
}

const search: AirTicketSearch = {
  origin: "New York",
  destination: "Los Angeles",
  date: new Date("2026-12-20"),
  tripType: "Two Way",
};

const flight: AirFlight = {
  flightNumber: "AN100",
  durationInHours: 6,
  departureTime: "08:00",
  airline: "Angular Airlines",
  price: 350,
};

const routeData: AirRoute = {
  id: 1,
  origin: "New York",
  destination: "Los Angeles",
  distance: 2451,
  flights: [flight],
};

describe("PurchaseAirlinesTicketComponent", () => {
  it("should load routes and navigate to search results", () => {
    const service = jasmine.createSpyObj<AirTicketService>(
      "AirTicketService",
      [
        "loadRoutes",
        "getSearch",
        "setSearch",
        "setActiveOrderId",
      ]
    );
    const orderService = jasmine.createSpyObj<PurchaseOrderService>(
      "PurchaseOrderService",
      ["startOrResumeOrder", "getOrder"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    const order: PurchaseOrder = {
      orderId: 8,
      status: PurchaseStatus.Open,
      type: PurchaseType.AirTicket,
    };
    service.loadRoutes.and.returnValue(of([routeData]));
    service.getSearch.and.returnValue(null);
    orderService.startOrResumeOrder.and.returnValue(order);
    orderService.getOrder.and.returnValue(order);
    const component = new PurchaseAirlinesTicketComponent(
      createRoute({ orderId: "8" }),
      router,
      service,
      orderService
    );

    component.ngOnInit();
    component.search.origin = "New York";
    component.search.destination = "Los Angeles";
    component.search.date = new Date("2026-12-20");
    component.search.tripType = "Two Way";
    component.searchFlights();

    expect(component.originOptions).toEqual(["New York"]);
    expect(component.destinationOptions).toEqual(["Los Angeles"]);
    expect(component.status).toBe(PurchaseStatus.Open);
    expect(service.setSearch).toHaveBeenCalledWith(component.search, routeData);
    expect(router.navigate).toHaveBeenCalledWith(["/display-air-lines"], {
      queryParams: { orderId: 8 },
    });
  });
});

describe("DisplayAirLinesComponent", () => {
  it("should calculate two-way price and select a flight", () => {
    const service = jasmine.createSpyObj<AirTicketService>(
      "AirTicketService",
      ["getSearch", "getSelectedRoute", "setSelectedFlight"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    service.getSearch.and.returnValue(search);
    service.getSelectedRoute.and.returnValue(routeData);
    const component = new DisplayAirLinesComponent(
      createRoute({ orderId: "8" }),
      router,
      service
    );

    component.ngOnInit();
    component.selectFlight(flight);

    expect(component.getFlightPrice(flight)).toBe(700);
    expect(service.setSelectedFlight).toHaveBeenCalledWith(flight);
    expect(router.navigate).toHaveBeenCalledWith(
      ["/enter-passenger-details"],
      { queryParams: { orderId: 8 } }
    );
  });
});

describe("EnterPassengerDetailsComponent", () => {
  it("should require all passenger fields before submit", () => {
    const service = jasmine.createSpyObj<AirTicketService>(
      "AirTicketService",
      ["getPassengerDetails", "setPassengerDetails"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    service.getPassengerDetails.and.returnValue(null);
    const component = new EnterPassengerDetailsComponent(
      createRoute({ orderId: "8" }),
      router,
      service
    );

    component.ngOnInit();
    expect(component.canSubmit).toBe(false);

    component.passenger = {
      firstName: "Sam",
      lastName: "Smith",
      middleName: "Lee",
      travelCard: "CARD123",
      numberOfBaggages: 2,
    };
    component.submitPassengerDetails();

    expect(service.setPassengerDetails).toHaveBeenCalledWith(
      component.passenger
    );
    expect(router.navigate).toHaveBeenCalledWith(
      ["/finalize-air-ticket-purchase"],
      { queryParams: { orderId: 8 } }
    );
  });
});

describe("FinalizeAirTicketPurchaseComponent", () => {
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

  it("should complete purchase after the loader delay", () => {
    const passenger: PassengerDetails = {
      firstName: "Sam",
      lastName: "Smith",
      middleName: "Lee",
      travelCard: "CARD123",
      numberOfBaggages: 2,
    };
    const service = jasmine.createSpyObj<AirTicketService>(
      "AirTicketService",
      [
        "getSearch",
        "getPassengerDetails",
        "getSelectedFlight",
        "getActiveOrderId",
        "clearPurchase",
      ]
    );
    const orderService = jasmine.createSpyObj<PurchaseOrderService>(
      "PurchaseOrderService",
      ["completeOrder"]
    );
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    service.getSearch.and.returnValue(search);
    service.getPassengerDetails.and.returnValue(passenger);
    service.getSelectedFlight.and.returnValue(flight);
    service.getActiveOrderId.and.returnValue(8);
    const component = new FinalizeAirTicketPurchaseComponent(
      router,
      service,
      orderService
    );

    component.ngOnInit();
    component.purchase();
    jasmine.clock().tick(2000);
    jasmine.clock().tick(1000);

    expect(component.totalPrice).toBe(700);
    expect(component.purchaseComplete).toBe(true);
    expect(orderService.completeOrder).toHaveBeenCalledWith(8);
    expect(service.clearPurchase).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(["/purchase-airlines-ticket"]);
  });
});
