import { Injectable } from "@angular/core";
import { Resolve } from "@angular/router";
import { Observable } from "rxjs";
import { IceCreamApplicationService } from "./application.service";

@Injectable({ providedIn: "root" })
export class IceCreamConfigResolver implements Resolve<boolean> {
  constructor(private applicationService: IceCreamApplicationService) {}

  resolve(): Observable<boolean> {
    return this.applicationService.loadResources();
  }
}
