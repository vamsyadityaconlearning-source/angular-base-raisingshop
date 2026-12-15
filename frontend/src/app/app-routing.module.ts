import { ProductDeleteComponent } from './components/product/product-delete/product-delete.component';
import { ProductUpdateComponent } from './components/product/product-update/product-update.component';
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";

import { ProductCrudComponent } from "./views/product-crud/product-crud.component";
import { ProductCreateComponent } from './components/product/product-create/product-create.component';
import { PurchaseProductComponent } from './components/purchase-product/purchase-product.component';
import { FinalizePurchaseComponent } from './components/finalize-purchase/finalize-purchase.component';
import { PurchasePerformanceComponent } from './components/purchase-performance/purchase-performance.component';
import { PurchaseIceCreamComponent } from './components/purchase-ice-cream/purchase-ice-cream.component';
import { ChooseIceCreamBaseComponent } from './components/purchase-ice-cream/choose-ice-cream-base.component';
import { ChooseIceCreamFlavoursComponent } from './components/purchase-ice-cream/choose-ice-cream-flavours.component';
import { IceCreamPaymentComponent } from './components/purchase-ice-cream/ice-cream-payment.component';
import { IceCreamConfigResolver } from './components/purchase-ice-cream/ice-cream-config.resolver';
import { IceCreamBaseGuard } from './components/purchase-ice-cream/ice-cream-base.guard';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PurchaseAirlinesTicketComponent } from './components/purchase-airlines-ticket/purchase-airlines-ticket.component';
import { DisplayAirLinesComponent } from './components/purchase-airlines-ticket/display-air-lines.component';
import { EnterPassengerDetailsComponent } from './components/purchase-airlines-ticket/enter-passenger-details.component';
import { FinalizeAirTicketPurchaseComponent } from './components/purchase-airlines-ticket/finalize-air-ticket-purchase.component';
import { PurchaseTravelTicketComponent } from './components/travel-booking/purchase-travel-ticket.component';
import { DisplayTravelOptionsComponent } from './components/travel-booking/display-travel-options.component';
import { EnterTravelPassengerDetailsComponent } from './components/travel-booking/enter-travel-passenger-details.component';
import { FinalizeTravelPurchaseComponent } from './components/travel-booking/finalize-travel-purchase.component';
import { PurchaseType } from './components/purchase-order.service';
import { WeatherComponent } from './components/weather/weather.component';


const routes: Routes = [
  {
    path: "",
    component: PurchaseProductComponent
  },
  {
    path: "finalize-purchase/:id",
    component: FinalizePurchaseComponent
  },
  {
    path: "products",
    component: ProductCrudComponent
  },
  {
    path: "products/create",
    component: ProductCreateComponent
  },
  {
    path: "products/update/:id",
    component: ProductUpdateComponent
  },
  {
    path: "products/delete/:id",
    component: ProductDeleteComponent
  },
  {
    path: "purchase-performance",
    component: PurchasePerformanceComponent
  },
  {
    path: "dashboard",
    component: DashboardComponent
  },
  {
    path: "weather",
    component: WeatherComponent
  },
  {
    path: "purchase-airlines-ticket",
    component: PurchaseAirlinesTicketComponent
  },
  {
    path: "display-air-lines",
    component: DisplayAirLinesComponent
  },
  {
    path: "enter-passenger-details",
    component: EnterPassengerDetailsComponent
  },
  {
    path: "finalize-air-ticket-purchase",
    component: FinalizeAirTicketPurchaseComponent
  },
  {
    path: "purchase-bus-ticket",
    component: PurchaseTravelTicketComponent,
    data: {
      bookingType: "bus",
      dataKey: "busRoutes",
      label: "Purchase Bus Tickets",
      routePath: "/purchase-bus-ticket",
      isHotel: false,
      purchaseType: PurchaseType.BusTicket
    }
  },
  {
    path: "purchase-train-ticket",
    component: PurchaseTravelTicketComponent,
    data: {
      bookingType: "train",
      dataKey: "trainRoutes",
      label: "Purchase Train Tickets",
      routePath: "/purchase-train-ticket",
      isHotel: false,
      purchaseType: PurchaseType.TrainTicket
    }
  },
  {
    path: "purchase-cruise-ticket",
    component: PurchaseTravelTicketComponent,
    data: {
      bookingType: "cruise",
      dataKey: "cruiseRoutes",
      label: "Purchase Cruise Tickets",
      routePath: "/purchase-cruise-ticket",
      isHotel: false,
      purchaseType: PurchaseType.CruiseTicket
    }
  },
  {
    path: "purchase-hotel-booking",
    component: PurchaseTravelTicketComponent,
    data: {
      bookingType: "hotel",
      dataKey: "hotelBookings",
      label: "Purchase Hotel Bookings",
      routePath: "/purchase-hotel-booking",
      isHotel: true,
      purchaseType: PurchaseType.HotelBooking
    }
  },
  {
    path: "display-travel-options",
    component: DisplayTravelOptionsComponent
  },
  {
    path: "enter-travel-passenger-details",
    component: EnterTravelPassengerDetailsComponent
  },
  {
    path: "finalize-travel-purchase",
    component: FinalizeTravelPurchaseComponent
  },
  {
    path: "purchase-ice-cream",
    component: PurchaseIceCreamComponent,
    resolve: { iceCreamConfig: IceCreamConfigResolver },
    children: [
      { path: "choose-base", component: ChooseIceCreamBaseComponent, canDeactivate: [IceCreamBaseGuard] },
      { path: "choose-flavours", component: ChooseIceCreamFlavoursComponent },
      { path: "payment", component: IceCreamPaymentComponent },
      { path: "", redirectTo: "choose-base", pathMatch: "full" }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
