import { Component, OnInit } from "@angular/core";
import {
  WeatherCurrent,
  WeatherDay,
  WeatherForecast,
} from "./weather.models";
import { WeatherService } from "./weather.service";

@Component({
  selector: "app-weather",
  templateUrl: "./weather.component.html",
  styleUrls: ["./weather.component.css"],
})
export class WeatherComponent implements OnInit {
  locations: string[] = [];
  selectedLocation = "";
  forecasts: WeatherForecast[] = [];
  loading = true;
  loadError = "";

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.weatherService.loadWeatherData().subscribe(
      (data) => {
        this.locations = Array.from(
          new Set(
            data.routes.reduce(
              (allLocations: string[], route) =>
                allLocations.concat(
                  route.origin,
                  route.destination ? [route.destination] : []
                ),
              []
            )
          )
        ).sort();
        this.forecasts = data.forecasts;
        this.selectedLocation = this.locations[0] || "";
        this.loading = false;
      },
      () => {
        this.loadError = "Unable to load weather data.";
        this.loading = false;
      }
    );
  }

  get selectedForecast(): WeatherForecast | undefined {
    return this.forecasts.find(
      (forecast) => forecast.location === this.selectedLocation
    );
  }

  get current(): WeatherCurrent | undefined {
    return this.selectedForecast
      ? this.selectedForecast.current
      : undefined;
  }

  get monthLabel(): string {
    if (!this.selectedForecast) {
      return "";
    }
    const [year, month] = this.selectedForecast.month.split("-").map(Number);
    return new Date(year, month - 1, 1).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  }

  get monthlyForecast(): WeatherDay[] {
    const forecast = this.selectedForecast;
    if (!forecast) {
      return [];
    }

    const [year, month] = forecast.month.split("-").map(Number);
    const numberOfDays = new Date(year, month, 0).getDate();
    const pattern = forecast.monthlyForecast;

    return Array.from({ length: numberOfDays }, (_, index) => {
      const dayNumber = index + 1;
      const sequenceIndex = index % pattern.conditionSequence.length;
      const condition = pattern.conditionSequence[sequenceIndex];
      const temperature =
        pattern.baseTemperature +
        pattern.temperatureOffsets[
          index % pattern.temperatureOffsets.length
        ];

      return {
        date: new Date(year, month - 1, dayNumber),
        dayNumber,
        weekday: new Date(year, month - 1, dayNumber).toLocaleDateString(
          "en-US",
          { weekday: "short" }
        ),
        temperature,
        high: temperature + 3,
        low: temperature - 4,
        condition,
        precipitation:
          pattern.precipitationSequence[
            index % pattern.precipitationSequence.length
          ],
        icon: this.weatherIcon(condition),
      };
    });
  }

  get hourlyForecast(): Array<{
    time: string;
    temperature: number;
    condition: string;
    precipitation: number;
    icon: string;
  }> {
    const current = this.current;
    if (!current) {
      return [];
    }

    const times = ["6pm", "7pm", "8pm", "9pm", "10pm"];
    const offsets = [0, 0, -1, -1, -2];
    return times.map((time, index) => ({
      time,
      temperature: current.temperature + offsets[index],
      condition: current.condition,
      precipitation: Math.max(
        0,
        current.humidity - index * 2
      ),
      icon: this.weatherIcon(current.condition),
    }));
  }

  changeLocation(location: string): void {
    this.selectedLocation = location;
  }

  weatherIcon(condition: string): string {
    const normalized = condition.toLowerCase();
    if (normalized.includes("rain")) {
      return "🌧️";
    }
    if (normalized.includes("snow")) {
      return "❄️";
    }
    if (normalized.includes("storm")) {
      return "⛈️";
    }
    if (normalized.includes("cloud")) {
      return "☁️";
    }
    return "☀️";
  }
}
