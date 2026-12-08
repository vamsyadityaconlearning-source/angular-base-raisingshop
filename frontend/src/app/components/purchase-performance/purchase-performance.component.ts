import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from "@angular/core";
import { MatTabChangeEvent } from "@angular/material/tabs";
import { Subscription } from "rxjs";
import * as d3 from "d3";
import { HeaderService } from "../template/header/header.service";
import { Purchase } from "./purchase-performance.model";
import { PurchasePerformanceService } from "./purchase-performance.service";

interface MonthlyValue {
  month: string;
  value: number;
}

@Component({
  selector: "app-purchase-performance",
  templateUrl: "./purchase-performance.component.html",
  styleUrls: ["./purchase-performance.component.css"],
})
export class PurchasePerformanceComponent implements AfterViewInit, OnDestroy {
  @ViewChild("countChart") countChart?: ElementRef<SVGSVGElement>;
  @ViewChild("spendChart") spendChart?: ElementRef<SVGSVGElement>;

  countChartType: "bar" | "line" = "bar";
  spendChartType: "bar" | "line" = "bar";
  countData: MonthlyValue[] = [];
  spendData: MonthlyValue[] = [];
  private subscription?: Subscription;
  private redrawTimer?: number;

  constructor(
    private purchaseService: PurchasePerformanceService,
    headerService: HeaderService
  ) {
    headerService.headerData = {
      title: "Purchase Performance",
      icon: "analytics",
      routeUrl: "/purchase-performance",
    };
  }

  ngAfterViewInit(): void {
    this.subscription = this.purchaseService.read().subscribe((purchases) => {
      this.countData = this.aggregatePurchases(purchases, false);
      this.spendData = this.aggregatePurchases(purchases, true);
      this.scheduleRedraw();
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    if (this.redrawTimer !== undefined) {
      window.clearTimeout(this.redrawTimer);
    }
  }

  setCountChartType(type: "bar" | "line"): void {
    this.countChartType = type;
    this.scheduleRedraw();
  }

  setSpendChartType(type: "bar" | "line"): void {
    this.spendChartType = type;
    this.scheduleRedraw();
  }

  onTabChange(event: MatTabChangeEvent): void {
    this.scheduleRedraw(event.index);
  }

  private aggregatePurchases(purchases: Purchase[], byMoney: boolean): MonthlyValue[] {
    const totals = new Map<string, number>();

    purchases.forEach((purchase) => {
      const month = purchase.purchaseDate.substring(0, 7);
      const value = byMoney ? Number(purchase.totalPrice) : 1;
      totals.set(month, (totals.get(month) || 0) + value);
    });

    return Array.from(totals.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, value]) => ({
        month,
        value,
      }));
  }

  private scheduleRedraw(tabIndex?: number): void {
    if (this.redrawTimer !== undefined) {
      window.clearTimeout(this.redrawTimer);
    }

    this.redrawTimer = window.setTimeout(() => {
      if (tabIndex !== 1 && this.countChart?.nativeElement) {
        this.drawChart(
          this.countChart.nativeElement,
          this.countData,
          this.countChartType,
          false
        );
      }
      if (tabIndex !== 0 && this.spendChart?.nativeElement) {
        this.drawChart(
          this.spendChart.nativeElement,
          this.spendData,
          this.spendChartType,
          true
        );
      }
    });
  }

  private drawChart(
    element: SVGSVGElement,
    data: MonthlyValue[],
    chartType: "bar" | "line",
    currency: boolean
  ): void {
    const svg = d3.select(element);
    svg.selectAll("*").remove();

    const width = 700;
    const height = 360;
    const margin = { top: 20, right: 30, bottom: 70, left: 80 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    svg.attr("viewBox", `0 0 ${width} ${height}`);

    const chart = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleBand<string>()
      .domain(data.map((item) => item.month))
      .range([0, innerWidth])
      .padding(0.25);

    const maximum = d3.max(data, (item) => item.value) || 1;
    const y = d3
      .scaleLinear()
      .domain([0, maximum])
      .nice()
      .range([innerHeight, 0]);

    chart
      .append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(
        d3.axisBottom(x).tickFormat((month) => this.formatMonth(month))
      )
      .selectAll("text")
      .attr("transform", "rotate(-35)")
      .style("text-anchor", "end");

    chart
      .append("g")
      .call(d3.axisLeft(y).ticks(6).tickFormat((value) =>
        currency
          ? d3.format("$,.0f")(Number(value))
          : d3.format(",")(Number(value))
      ));

    if (chartType === "bar") {
      chart
        .selectAll(".bar")
        .data(data)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", (item) => x(item.month) || 0)
        .attr("y", (item) => y(item.value))
        .attr("width", x.bandwidth())
        .attr("height", (item) => innerHeight - y(item.value))
        .attr("rx", 3)
        .attr("fill", currency ? "#3f51b5" : "#f38259");
    } else {
      const line = d3
        .line<MonthlyValue>()
        .x((item) => (x(item.month) || 0) + x.bandwidth() / 2)
        .y((item) => y(item.value))
        .curve(d3.curveMonotoneX);

      chart
        .append("path")
        .datum(data)
        .attr("fill", "none")
        .attr("stroke", currency ? "#3f51b5" : "#f38259")
        .attr("stroke-width", 3)
        .attr("d", line);

      chart
        .selectAll(".point")
        .data(data)
        .enter()
        .append("circle")
        .attr("class", "point")
        .attr("cx", (item) => (x(item.month) || 0) + x.bandwidth() / 2)
        .attr("cy", (item) => y(item.value))
        .attr("r", 5)
        .attr("fill", currency ? "#3f51b5" : "#f38259");
    }

    chart
      .append("text")
      .attr("class", "axis-title")
      .attr("x", innerWidth / 2)
      .attr("y", innerHeight + 65)
      .attr("text-anchor", "middle")
      .text("Month");
  }

  private formatMonth(month: string): string {
    const date = new Date(`${month}-01T00:00:00`);
    return date.toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    });
  }
}
