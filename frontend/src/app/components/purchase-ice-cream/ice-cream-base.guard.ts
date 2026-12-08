import { Injectable } from "@angular/core";
import { CanDeactivate } from "@angular/router";
import { ChooseIceCreamBaseComponent } from "./choose-ice-cream-base.component";

@Injectable({ providedIn: "root" })
export class IceCreamBaseGuard implements CanDeactivate<ChooseIceCreamBaseComponent> {
  canDeactivate(component: ChooseIceCreamBaseComponent): boolean {
    return component.onSubmit();
  }
}
