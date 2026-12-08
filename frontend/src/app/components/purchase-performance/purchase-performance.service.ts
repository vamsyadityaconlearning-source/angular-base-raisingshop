import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, EMPTY } from "rxjs";
import { catchError, map } from "rxjs/operators";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Purchase } from "./purchase-performance.model";

@Injectable({
  providedIn: "root",
})
export class PurchasePerformanceService {
  baseUrl = "http://localhost:3000/purchases";

  constructor(private http: HttpClient, private snackBar: MatSnackBar) {}

  read(): Observable<Purchase[]> {
    return this.http.get<Purchase[]>(this.baseUrl).pipe(
      map((purchases) => purchases),
      catchError(() => {
        this.snackBar.open("An error has occurred!", "X", {
          duration: 3000,
          horizontalPosition: "right",
          verticalPosition: "top",
          panelClass: ["msg-error"],
        });
        return EMPTY;
      })
    );
  }
}
