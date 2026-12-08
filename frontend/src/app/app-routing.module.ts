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
