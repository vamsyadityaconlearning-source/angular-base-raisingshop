import { NavigationEnd, Router } from "@angular/router";
import { of } from "rxjs";
import { AppComponent } from "./app.component";
import { ProductCrudComponent } from "./views/product-crud/product-crud.component";
import { DashboardComponent } from "./components/dashboard/dashboard.component";
import {
  PurchaseOrder,
  PurchaseOrderService,
  PurchaseStatus,
  PurchaseType,
} from "./components/purchase-order.service";
import { FinalizePurchaseComponent } from "./components/finalize-purchase/finalize-purchase.component";
import { PurchaseProductComponent } from "./components/purchase-product/purchase-product.component";
import { PurchasePerformanceComponent } from "./components/purchase-performance/purchase-performance.component";
import { HeaderComponent } from "./components/template/header/header.component";
import { FooterComponent } from "./components/template/footer/footer.component";
import { NavComponent } from "./components/template/nav/nav.component";
import { HeaderService } from "./components/template/header/header.service";
import { ProductService } from "./components/product/product.service";
import { Product } from "./components/product/product.model";
import { PurchasePerformanceService } from "./components/purchase-performance/purchase-performance.service";
import { ActivatedRoute } from "@angular/router";
import { convertToParamMap } from "@angular/router";
import { WeatherComponent } from "./components/weather/weather.component";
import { WeatherService } from "./components/weather/weather.service";

function createRoute(
  params: { [key: string]: string } = {},
  queryParams: { [key: string]: string } = {}
): ActivatedRoute {
  const route: ActivatedRoute = Object.create(ActivatedRoute.prototype);
  Object.defineProperty(route, "snapshot", {
    value: {
      paramMap: convertToParamMap(params),
      queryParamMap: convertToParamMap(queryParams),
    },
  });
  return route;
}

describe("AppComponent", () => {
  it("should create", () => {
    expect(new AppComponent()).toBeTruthy();
  });
});

describe("ProductCrudComponent", () => {
  it("should set header data and navigate to product creation", () => {
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    const headerService = new HeaderService();
    const component = new ProductCrudComponent(router, headerService);

    component.navigateToProductCreate();

    expect(headerService.headerData.title).toBe("Admin");
    expect(router.navigate).toHaveBeenCalledWith(["/products/create"]);
  });
});

describe("DashboardComponent", () => {
  let orderService: jasmine.SpyObj<PurchaseOrderService>;
  let router: jasmine.SpyObj<Router>;
  let component: DashboardComponent;

  beforeEach(() => {
    orderService = jasmine.createSpyObj<PurchaseOrderService>(
      "PurchaseOrderService",
      ["getOrders", "getOrder", "completeOrder"]
    );
    router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    component = new DashboardComponent(orderService, router);
  });

  it("should load orders and enable completion for an open order", () => {
    const order: PurchaseOrder = {
      orderId: 7,
      status: PurchaseStatus.Open,
      type: PurchaseType.AirTicket,
    };
    orderService.getOrders.and.returnValue([order]);

    component.ngOnInit();
    component.selectedOrderId = 7;

    expect(component.orders).toEqual([order]);
    expect(component.canCompletePurchase).toBe(true);
  });

  it("should navigate to the selected purchase type", () => {
    component.orders = [
      {
        orderId: 9,
        status: PurchaseStatus.Open,
        type: PurchaseType.BusTicket,
      },
    ];
    component.selectedOrderId = 9;

    component.completePurchase();

    expect(router.navigate).toHaveBeenCalledWith(["/purchase-bus-ticket"], {
      queryParams: { orderId: 9 },
    });
  });
});

describe("FinalizePurchaseComponent", () => {
  let component: FinalizePurchaseComponent;
  let productService: jasmine.SpyObj<ProductService>;
  let orderService: jasmine.SpyObj<PurchaseOrderService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    jasmine.clock().install();
    productService = jasmine.createSpyObj<ProductService>(
      "ProductService",
      ["readById", "showMessage"]
    );
    orderService = jasmine.createSpyObj<PurchaseOrderService>(
      "PurchaseOrderService",
      ["completeOrder"]
    );
    router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    const route = createRoute({ id: "4" }, { orderId: "12" });
    component = new FinalizePurchaseComponent(
      route,
      router,
      productService,
      orderService,
      new HeaderService()
    );
  });

  afterEach(() => {
    jasmine.clock().uninstall();
  });

  it("should load a product and calculate total price", () => {
    productService.readById.and.returnValue(
      of({ id: 4, name: "Pen", price: 5.89 })
    );

    component.ngOnInit();
    component.quantity = 2;

    expect(component.product.name).toBe("Pen");
    expect(component.totalPrice).toBeCloseTo(11.78);
  });

  it("should update quantity and complete the order after submission", () => {
    component.product = { id: 4, name: "Pen", price: 5.89 };
    const input = document.createElement("input");
    input.value = "3";
    const event = new Event("input");
    Object.defineProperty(event, "target", { value: input });

    component.updateQuantity(event);
    component.submitPurchase();
    jasmine.clock().tick(2000);

    expect(component.quantity).toBe(3);
    expect(orderService.completeOrder).toHaveBeenCalledWith(12);
    expect(router.navigate).toHaveBeenCalledWith(["/"]);
  });
});

describe("PurchaseProductComponent", () => {
  it("should initialize an order and load products", () => {
    const productService = jasmine.createSpyObj<ProductService>(
      "ProductService",
      ["read"]
    );
    const orderService = jasmine.createSpyObj<PurchaseOrderService>(
      "PurchaseOrderService",
      ["startOrResumeOrder", "getOrder"]
    );
    const order: PurchaseOrder = {
      orderId: 3,
      status: PurchaseStatus.Open,
      type: PurchaseType.Product,
    };
    productService.read.and.returnValue(
      of([{ id: 1, name: "Pen", price: 5.89 }])
    );
    orderService.startOrResumeOrder.and.returnValue(order);
    orderService.getOrder.and.returnValue(order);
    const component = new PurchaseProductComponent(
      productService,
      createRoute({}, { orderId: "3" }),
      orderService,
      new HeaderService()
    );

    component.ngOnInit();

    expect(component.orderId).toBe(3);
    expect(component.status).toBe(PurchaseStatus.Open);
    expect(component.products.length).toBe(1);
  });
});

describe("PurchasePerformanceComponent", () => {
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

  it("should aggregate purchases and switch chart types", () => {
    const service = jasmine.createSpyObj<PurchasePerformanceService>(
      "PurchasePerformanceService",
      ["read"]
    );
    service.read.and.returnValue(
      of([
        {
          id: 1,
          productId: 1,
          quantity: 1,
          totalPrice: 10,
          purchaseDate: "2026-01-01",
        },
        {
          id: 2,
          productId: 2,
          quantity: 1,
          totalPrice: 15,
          purchaseDate: "2026-01-02",
        },
      ])
    );
    const component = new PurchasePerformanceComponent(
      service,
      new HeaderService()
    );

    component.ngAfterViewInit();
    jasmine.clock().tick(0);
    component.setCountChartType("line");
    component.setSpendChartType("line");

    expect(component.countData).toEqual([
      { month: "2026-01", value: 2 },
    ]);
    expect(component.spendData).toEqual([
      { month: "2026-01", value: 25 },
    ]);
    expect(component.countChartType).toBe("line");
    expect(component.spendChartType).toBe("line");
  });
});

describe("Template components", () => {
  it("should expose header values", () => {
    const headerService = new HeaderService();
    headerService.headerData = {
      title: "Test",
      icon: "test",
      routeUrl: "/test",
    };
    const component = new HeaderComponent(headerService);

    expect(component.title).toBe("Test");
    expect(component.icon).toBe("test");
    expect(component.routeUrl).toBe("/test");
  });

  it("should create the footer", () => {
    expect(new FooterComponent()).toBeTruthy();
  });

  it("should keep air tickets as the last navigation item", () => {
    const router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
    Object.defineProperty(router, "events", {
      value: of(
        new NavigationEnd(
          1,
          "/purchase-airlines-ticket",
          "/purchase-airlines-ticket"
        )
      ),
    });
    const headerService = new HeaderService();
    const component = new NavComponent(router, headerService);

    expect(component.navigationItems[component.navigationItems.length - 1].label)
      .toBe("Weather");
    expect(headerService.headerData.title).toBe("Purchase Air Tickets");
  });
});

describe("WeatherComponent", () => {
  it("should derive route locations and render the month forecast", () => {
    const weatherService = jasmine.createSpyObj<WeatherService>(
      "WeatherService",
      ["loadWeatherData"]
    );
    weatherService.loadWeatherData.and.returnValue(
      of({
        routes: [
          { origin: "New York", destination: "Los Angeles" },
          { origin: "Chicago", destination: "Miami" },
        ],
        forecasts: [
          {
            location: "New York",
            month: "2026-12",
            current: {
              temperature: 4,
              feelsLike: 1,
              condition: "Light rain",
              high: 5,
              low: -3,
              humidity: 93,
              windSpeed: 20,
              pressure: 100.3,
              visibility: 2.8,
              sunrise: "7:43 AM",
              sunset: "4:44 PM",
            },
            monthlyForecast: {
              baseTemperature: 7,
              conditionSequence: ["Light rain", "Sunny"],
              temperatureOffsets: [0, -1],
              precipitationSequence: [70, 10],
            },
          },
        ],
      })
    );
    const component = new WeatherComponent(weatherService);

    component.ngOnInit();

    expect(component.locations).toEqual([
      "Chicago",
      "Los Angeles",
      "Miami",
      "New York",
    ]);
    expect(component.selectedLocation).toBe("Chicago");
    expect(component.monthlyForecast.length).toBe(0);
    component.changeLocation("New York");
    expect(component.monthlyForecast.length).toBe(31);
    expect(component.current.temperature).toBe(4);
  });
});
