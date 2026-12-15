export interface WeatherRoute {
  origin: string;
  destination?: string;
}

export interface WeatherCurrent {
  temperature: number;
  feelsLike: number;
  condition: string;
  high: number;
  low: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  sunrise: string;
  sunset: string;
}

export interface WeatherMonthlyPattern {
  baseTemperature: number;
  conditionSequence: string[];
  temperatureOffsets: number[];
  precipitationSequence: number[];
}

export interface WeatherForecast {
  location: string;
  month: string;
  current: WeatherCurrent;
  monthlyForecast: WeatherMonthlyPattern;
}

export interface WeatherData {
  routes: WeatherRoute[];
  forecasts: WeatherForecast[];
}

export interface WeatherDay {
  date: Date;
  dayNumber: number;
  weekday: string;
  temperature: number;
  high: number;
  low: number;
  condition: string;
  precipitation: number;
  icon: string;
}
