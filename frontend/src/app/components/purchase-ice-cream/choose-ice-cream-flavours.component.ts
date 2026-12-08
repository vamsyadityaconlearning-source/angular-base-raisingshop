import { Component, OnInit } from "@angular/core";
import { IceCreamApplicationService } from "./application.service";
import {
  FlavourDetails,
  IceCreamFlavour,
  PurchaseDetails,
} from "./purchase-ice-cream.models";

@Component({
  selector: "app-choose-ice-cream-flavours",
  templateUrl: "./choose-ice-cream-flavours.component.html",
  styleUrls: ["./choose-ice-cream-flavours.component.css"],
})
export class ChooseIceCreamFlavoursComponent implements OnInit {
  content: { [key: string]: string };
  flavours: string[] = [];
  scoops: { [flavour: string]: number } = {};
  purchaseDetails: PurchaseDetails;
  maxScoops: number;
  displayError = false;

  constructor(private applicationService: IceCreamApplicationService) {
    this.content = applicationService.getContent();
    this.purchaseDetails = applicationService.getPurchaseDetails();
    this.maxScoops = applicationService.getConfig().maxScoops;
  }

  ngOnInit(): void {
    this.flavours = Object.keys(IceCreamFlavour).filter((key) =>
      isNaN(Number(key))
    );
    this.purchaseDetails.flavours.forEach((selection) => {
      this.scoops[selection.flavour] = selection.numberOfScoops;
    });
  }

  isDisabled(flavour: string): boolean {
    const selected = (name: string) => (this.scoops[name] || 0) > 0;
    if (flavour === "CookieDough" && this.purchaseDetails.base === "SugarCone") {
      return true;
    }
    if (flavour === "Strawberry" && selected("MintChocolateChip")) {
      return true;
    }
    if (flavour === "MintChocolateChip" && selected("Strawberry")) {
      return true;
    }

    const cakeConeConflicts: { [name: string]: string[] } = {
      CookiesAndCream: ["MooseTracks", "Vanilla"],
      MooseTracks: ["CookiesAndCream", "Vanilla"],
      Vanilla: ["CookiesAndCream", "MooseTracks"],
    };
    if (this.purchaseDetails.base === "CakeCone") {
      return (cakeConeConflicts[flavour] || []).some(selected);
    }
    return false;
  }

  updateFlavours(flavour: string): void {
    const numberOfScoops = Number(this.scoops[flavour]) || 0;
    const total = Object.keys(this.scoops).reduce(
      (sum, key) => sum + (Number(this.scoops[key]) || 0),
      0
    );
    if (numberOfScoops < 0 || !Number.isInteger(numberOfScoops) || total > this.maxScoops) {
      this.scoops[flavour] = 0;
      this.displayError = true;
    } else {
      this.displayError = false;
    }

    const selections: FlavourDetails[] = this.flavours
      .filter((name) => (this.scoops[name] || 0) > 0)
      .map((name) => ({
        flavour: name,
        numberOfScoops: this.scoops[name],
      }));
    this.purchaseDetails.flavours = selections;
  }
}
