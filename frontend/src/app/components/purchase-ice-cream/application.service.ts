import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, forkJoin, of } from "rxjs";
import { map, tap } from "rxjs/operators";
import { IceCreamConfig, PaymentDetails, PurchaseDetails } from "./purchase-ice-cream.models";

@Injectable({ providedIn: "root" })
export class IceCreamApplicationService {
  private config?: IceCreamConfig;
  private content?: { [key: string]: string };
  private purchaseDetails?: PurchaseDetails;
  private activeOrderId?: number;

  constructor(private http: HttpClient) {}

  loadResources(): Observable<boolean> {
    return forkJoin([
      this.http.get<IceCreamConfig>("http://localhost:3000/icecreamConfig"),
      this.http.get<{ [key: string]: string }>("assets/config/ice-cream-content.json"),
    ]).pipe(
      tap(([config, content]) => {
        this.config = config;
        this.content = content;
      }),
      map(() => true)
    );
  }

  getConfig(): IceCreamConfig {
    if (!this.config) {
      throw new Error("Ice cream configuration has not been loaded.");
    }
    return this.config;
  }

  getContent(): { [key: string]: string } {
    if (!this.content) {
      throw new Error("Ice cream content has not been loaded.");
    }
    return this.content;
  }

  setPurchaseDetails(details: PurchaseDetails): void {
    this.purchaseDetails = details;
  }

  getPurchaseDetails(): PurchaseDetails {
    if (!this.purchaseDetails) {
      this.purchaseDetails = new PurchaseDetails();
    }
    return this.purchaseDetails;
  }

  setActiveOrderId(orderId: number): void {
    this.activeOrderId = orderId;
  }

  getActiveOrderId(): number | undefined {
    return this.activeOrderId;
  }

  submitPayment(details: PaymentDetails): Observable<any> {
    return of({});
  }
}
