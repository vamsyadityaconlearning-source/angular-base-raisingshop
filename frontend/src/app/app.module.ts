import { BrowserModule } from '@angular/platform-browser';
import { NgModule, LOCALE_ID } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HeaderComponent } from './components/template/header/header.component';

import { MatToolbarModule } from '@angular/material/toolbar';
import { FooterComponent } from './components/template/footer/footer.component';
import { NavComponent } from './components/template/nav/nav.component';

import { MatSidenavModule } from  '@angular/material/sidenav';
import { MatCardModule } from  '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { ProductCrudComponent } from './views/product-crud/product-crud.component';
import { ProductCreateComponent } from './components/product/product-create/product-create.component';
import { MatButtonModule } from  '@angular/material/button';
import { MatSnackBarModule } from  '@angular/material/snack-bar';
import { HttpClientModule } from  '@angular/common/http';

import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ProductReadComponent } from './components/product/product-read/product-read.component';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';


import localePt from '@angular/common/locales/pt';
import { registerLocaleData } from  '@angular/common';
import { ForDirective } from './directives/for.directive';
import { ProductUpdateComponent } from './components/product/product-update/product-update.component';
import { ProductDeleteComponent } from './components/product/product-delete/product-delete.component';
import { PurchaseProductComponent } from './components/purchase-product/purchase-product.component';
import { FinalizePurchaseComponent } from './components/finalize-purchase/finalize-purchase.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { PurchasePerformanceComponent } from './components/purchase-performance/purchase-performance.component';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { PurchaseIceCreamComponent } from './components/purchase-ice-cream/purchase-ice-cream.component';
import { ChooseIceCreamBaseComponent } from './components/purchase-ice-cream/choose-ice-cream-base.component';
import { ChooseIceCreamFlavoursComponent } from './components/purchase-ice-cream/choose-ice-cream-flavours.component';
import { IceCreamPaymentComponent } from './components/purchase-ice-cream/ice-cream-payment.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { PurchaseAirlinesTicketComponent } from './components/purchase-airlines-ticket/purchase-airlines-ticket.component';
import { DisplayAirLinesComponent } from './components/purchase-airlines-ticket/display-air-lines.component';
import { EnterPassengerDetailsComponent } from './components/purchase-airlines-ticket/enter-passenger-details.component';
import { FinalizeAirTicketPurchaseComponent } from './components/purchase-airlines-ticket/finalize-air-ticket-purchase.component';
import { PurchaseTravelTicketComponent } from './components/travel-booking/purchase-travel-ticket.component';
import { DisplayTravelOptionsComponent } from './components/travel-booking/display-travel-options.component';
import { EnterTravelPassengerDetailsComponent } from './components/travel-booking/enter-travel-passenger-details.component';
import { FinalizeTravelPurchaseComponent } from './components/travel-booking/finalize-travel-purchase.component';
import { WeatherComponent } from './components/weather/weather.component';

registerLocaleData(localePt);

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    NavComponent,
    ProductCrudComponent,
    ProductCreateComponent,
    ProductReadComponent,
    ForDirective,
    ProductUpdateComponent,
    ProductDeleteComponent,
    PurchaseProductComponent,
    FinalizePurchaseComponent,
    PurchasePerformanceComponent,
    PurchaseIceCreamComponent,
    ChooseIceCreamBaseComponent,
    ChooseIceCreamFlavoursComponent,
    IceCreamPaymentComponent,
    DashboardComponent,
    PurchaseAirlinesTicketComponent,
    DisplayAirLinesComponent,
    EnterPassengerDetailsComponent,
    FinalizeAirTicketPurchaseComponent,
    PurchaseTravelTicketComponent,
    DisplayTravelOptionsComponent,
    EnterTravelPassengerDetailsComponent,
    FinalizeTravelPurchaseComponent,
    WeatherComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatSnackBarModule,
    HttpClientModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatTabsModule,
    MatButtonToggleModule,
    MatSelectModule,
    MatRadioModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  providers: [{
    provide: LOCALE_ID,
    useValue: 'pt-BR'
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
