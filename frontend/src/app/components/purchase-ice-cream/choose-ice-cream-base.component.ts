import { Component, OnInit, ViewChild } from "@angular/core";
import { NgForm } from "@angular/forms";
import { IceCreamApplicationService } from "./application.service";
import { IceCreamBase, PurchaseDetails } from "./purchase-ice-cream.models";

@Component({
  selector: "app-choose-ice-cream-base",
  templateUrl: "./choose-ice-cream-base.component.html",
  styleUrls: ["./choose-ice-cream-base.component.css"],
})
export class ChooseIceCreamBaseComponent implements OnInit {
  @ViewChild("creamBaseForm") creamBaseForm?: NgForm;
  content: { [key: string]: string };
  users: Array<{ userSeqNum: number; userName: string }> = [];
  bases: string[] = [];
  purchaseDetails: PurchaseDetails;

  constructor(private applicationService: IceCreamApplicationService) {
    this.content = applicationService.getContent();
    this.purchaseDetails = applicationService.getPurchaseDetails();
  }

  ngOnInit(): void {
    this.users = this.applicationService.getConfig().users;
    this.bases = Object.keys(IceCreamBase).filter((key) =>
      isNaN(Number(key))
    );
  }

  onSubmit(): boolean {
    return !!this.creamBaseForm && this.creamBaseForm.valid;
  }
}
