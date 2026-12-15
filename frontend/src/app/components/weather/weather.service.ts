import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { forkJoin, Observable } from "rxjs";
import { map } from "rxjs/operators";
import {
  WeatherData,
  WeatherForecast,
  WeatherRoute,
} from "./weather.models";

@Injectable({ providedIn: "root" })
export class WeatherService {
  constructor(private http: HttpClient) {}

  loadWeatherData(): Observable<WeatherData> {
    return forkJoin([
      this.http.get<WeatherRoute[]>("http://localhost:3000/airRoutes"),
      this.http.get<WeatherRoute[]>("http://localhost:3000/busRoutes"),
      this.http.get<WeatherRoute[]>("http://localhost:3000/trainRoutes"),
      this.http.get<WeatherRoute[]>("http://localhost:3000/cruiseRoutes"),
      this.http.get<WeatherForecast[]>(
        "http://localhost:3000/weatherForecasts"
      ),
    ]).pipe(
      map(([airRoutes, busRoutes, trainRoutes, cruiseRoutes, forecasts]) => ({
        routes: [
          ...airRoutes,
          ...busRoutes,
          ...trainRoutes,
          ...cruiseRoutes,
        ],
        forecasts,
      }))
    );
  }
}
