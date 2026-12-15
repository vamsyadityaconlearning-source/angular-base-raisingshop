import { of, throwError } from "rxjs";
import { WeatherComponent } from "./weather.component";
import { WeatherService } from "./weather.service";
import { WeatherData } from "./weather.models";

describe("WeatherComponent", () => {
  let weatherService: jasmine.SpyObj<WeatherService>;

  const weatherData: WeatherData = {
    routes: [
      { origin: "New York", destination: "Los Angeles" },
      { origin: "Chicago", destination: "Miami" },
      { origin: "Seattle", destination: "Alaska" },
    ],
    forecasts: [
      {
        location: "New York",
        month: "2026-12",
        current: {
          temperature: 4,
          feelsLike: 1,
          condition: "Light rain",
          high: 5,
          low: -3,
          humidity: 93,
          windSpeed: 20,
          pressure: 100.3,
          visibility: 2.8,
          sunrise: "7:43 AM",
          sunset: "4:44 PM",
        },
        monthlyForecast: {
          baseTemperature: 7,
          conditionSequence: ["Light rain", "Sunny", "Cloudy"],
          temperatureOffsets: [0, -1, 2],
          precipitationSequence: [70, 10, 35],
        },
      },
      {
        location: "Miami",
        month: "2026-12",
        current: {
          temperature: 24,
          feelsLike: 26,
          condition: "Sunny",
          high: 27,
          low: 21,
          humidity: 72,
          windSpeed: 14,
          pressure: 101.2,
          visibility: 12,
          sunrise: "6:59 AM",
          sunset: "5:34 PM",
        },
        monthlyForecast: {
          baseTemperature: 24,
          conditionSequence: ["Sunny", "Partly cloudy"],
          temperatureOffsets: [0, 1],
          precipitationSequence: [10, 25],
        },
      },
    ],
  };

  beforeEach(() => {
    weatherService = jasmine.createSpyObj<WeatherService>(
      "WeatherService",
      ["loadWeatherData"]
    );
  });

  it("should derive unique sorted locations from all route origins and destinations", () => {
    weatherService.loadWeatherData.and.returnValue(of(weatherData));
    const component = new WeatherComponent(weatherService);

    component.ngOnInit();

    expect(component.locations).toEqual([
      "Alaska",
      "Chicago",
      "Los Angeles",
      "Miami",
      "New York",
      "Seattle",
    ]);
    expect(component.selectedLocation).toBe("Alaska");
    expect(component.loading).toBe(false);
  });

  it("should select a location and expose its current weather", () => {
    weatherService.loadWeatherData.and.returnValue(of(weatherData));
    const component = new WeatherComponent(weatherService);
    component.ngOnInit();

    component.changeLocation("New York");

    expect(component.selectedLocation).toBe("New York");
    expect(component.current).toEqual(weatherData.forecasts[0].current);
    expect(component.monthLabel).toBe("December 2026");
  });

  it("should generate a 31-day monthly forecast", () => {
    weatherService.loadWeatherData.and.returnValue(of(weatherData));
    const component = new WeatherComponent(weatherService);
    component.ngOnInit();
    component.changeLocation("New York");

    const forecast = component.monthlyForecast;

    expect(forecast.length).toBe(31);
    expect(forecast[0].dayNumber).toBe(1);
    expect(forecast[30].dayNumber).toBe(31);
    expect(forecast[0].condition).toBe("Light rain");
    expect(forecast[0].temperature).toBe(7);
    expect(forecast[1].condition).toBe("Sunny");
    expect(forecast[1].temperature).toBe(6);
  });

  it("should generate hourly values from current weather", () => {
    weatherService.loadWeatherData.and.returnValue(of(weatherData));
    const component = new WeatherComponent(weatherService);
    component.ngOnInit();
    component.changeLocation("New York");

    const hourly = component.hourlyForecast;

    expect(hourly.length).toBe(5);
    expect(hourly[0].time).toBe("6pm");
    expect(hourly[0].temperature).toBe(4);
    expect(hourly[4].temperature).toBe(2);
    expect(hourly[0].precipitation).toBe(93);
  });

  it("should select weather icons by condition", () => {
    const component = new WeatherComponent(weatherService);

    expect(component.weatherIcon("Light rain")).toBe("🌧️");
    expect(component.weatherIcon("Snow")).toBe("❄️");
    expect(component.weatherIcon("Thunderstorm")).toBe("⛈️");
    expect(component.weatherIcon("Cloudy")).toBe("☁️");
    expect(component.weatherIcon("Sunny")).toBe("☀️");
  });

  it("should report a load error and stop loading", () => {
    weatherService.loadWeatherData.and.returnValue(
      throwError("weather unavailable")
    );
    const component = new WeatherComponent(weatherService);

    component.ngOnInit();

    expect(component.loadError).toBe("Unable to load weather data.");
    expect(component.loading).toBe(false);
  });

  it("should return empty forecast values when no location is selected", () => {
    weatherService.loadWeatherData.and.returnValue(of(weatherData));
    const component = new WeatherComponent(weatherService);

    component.ngOnInit();
    component.changeLocation("Unknown");

    expect(component.current).toBeUndefined();
    expect(component.monthlyForecast).toEqual([]);
    expect(component.hourlyForecast).toEqual([]);
    expect(component.monthLabel).toBe("");
  });
});
