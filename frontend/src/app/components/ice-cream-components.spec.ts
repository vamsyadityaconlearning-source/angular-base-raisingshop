import { ActivatedRoute, convertToParamMap, Router } from "@angular/router";
import { NgForm } from "@angular/forms";
import { of } from "rxjs";
import { IceCreamApplicationService } from "./purchase-ice-cream/application.service";
import { PurchaseIceCreamComponent } from "./purchase-ice-cream/purchase-ice-cream.component";
import { ChooseIceCreamBaseComponent } from "./purchase-ice-cream/choose-ice-cream-base.component";
import { ChooseIceCreamFlavoursComponent } from "./purchase-ice-cream/choose-ice-cream-flavours.component";
import { IceCreamPaymentComponent } from "./purchase-ice-cream/ice-cream-payment.component";
import {
  IceCreamConfig,
  PurchaseDetails,
} from "./purchase-ice-cream/purchase-ice-cream.models";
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
  Object.defineProperty(route, "data", { value: of({}) });
  return route;
}

function createApplicationService(
  details: PurchaseDetails
): jasmine.SpyObj<IceCreamApplicationService> {
  const service = jasmine.createSpyObj<IceCreamApplicationService>(
    "IceCreamApplicationService",
    [
      "getContent",
      "getConfig",
      "getPurchaseDetails",
      "setPurchaseDetails",
      "setActiveOrderId",
      "getActiveOrderId",
      "submitPayment",
    ]
  );
  service.getContent.and.returnValue({ chooseBase: "Choose base" });
  service.getConfig.and.returnValue({
    iceCreamBaseCosts: { Cup: 2 },
    iceCreamScoopCosts: { "1": 1 },
    maxScoops: 4,
    apiHeaders: {},
    users: [{ userSeqNum: 1, userName: "User", userId: "u", userAuthCd: "a" }],
  } as IceCreamConfig);
  service.getPurchaseDetails.and.returnValue(details);
  service.getActiveOrderId.and.returnValue(5);
  service.submitPayment.and.returnValue(of({}));
  return service;
}

describe("PurchaseIceCreamComponent", () => {
  it("should initialize an ice-cream order", () => {
    const applicationService = createApplicationService(new PurchaseDetails());
    const orderService = jasmine.createSpyObj<PurchaseOrderService>(
      "PurchaseOrderService",
      ["startOrResumeOrder", "getOrder"]
    );
    const order: PurchaseOrder = {
      orderId: 5,
      status: PurchaseStatus.Open,
      type: PurchaseType.IceCream,
    };
    orderService.startOrResumeOrder.and.returnValue(order);
    orderService.getOrder.and.returnValue(order);
    const component = new PurchaseIceCreamComponent(
      createRoute({ orderId: "5" }),
      applicationService,
      orderService
    );

    component.ngOnInit();

    expect(component.orderId).toBe(5);
    expect(component.status).toBe(PurchaseStatus.Open);
    expect(applicationService.setActiveOrderId).toHaveBeenCalledWith(5);
  });
});

describe("ChooseIceCreamBaseComponent", () => {
  it("should load users and validate the base form", () => {
    const details = new PurchaseDetails();
    const applicationService = createApplicationService(details);
    const component = new ChooseIceCreamBaseComponent(applicationService);
    component.creamBaseForm = { valid: true } as NgForm;

    component.ngOnInit();

    expect(component.users.length).toBe(1);
    expect(component.bases.length).toBeGreaterThan(0);
    expect(component.onSubmit()).toBe(true);
  });
});

describe("ChooseIceCreamFlavoursComponent", () => {
  it("should update selected flavours and reject excessive scoops", () => {
    const details = new PurchaseDetails();
    const applicationService = createApplicationService(details);
    const component = new ChooseIceCreamFlavoursComponent(applicationService);
    component.scoops.Vanilla = 5;

    component.ngOnInit();
    component.updateFlavours("Vanilla");

    expect(component.displayError).toBe(true);
    expect(component.scoops.Vanilla).toBe(0);
    expect(details.flavours).toEqual([]);
  });
});

describe("IceCreamPaymentComponent", () => {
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

  it("should calculate payment and complete the order", () => {
    const details = new PurchaseDetails();
    details.base = "Cup";
    details.userName = 1;
    details.flavours = [{ flavour: "Vanilla", numberOfScoops: 1 }];
    const applicationService = createApplicationService(details);
    const orderService = jasmine.createSpyObj<PurchaseOrderService>(
      "PurchaseOrderService",
      ["completeOrder"]
    );
    const component = new IceCreamPaymentComponent(
      applicationService,
      orderService
    );

    component.ngOnInit();
    component.submitPayment();
    jasmine.clock().tick(2000);

    expect(details.paymentAmount).toBe(3);
    expect(component.response).toBe(true);
    expect(orderService.completeOrder).toHaveBeenCalledWith(5);
  });
});
