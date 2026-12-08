import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { IceCreamApplicationService } from "./application.service";
import { PurchaseDetails } from "./purchase-ice-cream.models";

@Component({
  selector: "app-purchase-ice-cream",
  templateUrl: "./purchase-ice-cream.component.html",
  styleUrls: ["./purchase-ice-cream.component.css"],
})
export class PurchaseIceCreamComponent implements OnInit {
  content: { [key: string]: string };
  purchaseDetails: PurchaseDetails;

  constructor(
    route: ActivatedRoute,
    private applicationService: IceCreamApplicationService
  ) {
    this.content = this.applicationService.getContent();
    this.purchaseDetails = new PurchaseDetails();
    this.applicationService.setPurchaseDetails(this.purchaseDetails);
    route.data.subscribe(() => {
      this.content = this.applicationService.getContent();
    });
  }

  ngOnInit(): void {}
}
