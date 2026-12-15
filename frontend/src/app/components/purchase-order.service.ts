import { Injectable } from "@angular/core";

export enum PurchaseStatus {
  Open = "Open",
  Completed = "Completed",
}

export enum PurchaseType {
  IceCream = "I",
  Product = "P",
  AirTicket = "A",
  BusTicket = "B",
  TrainTicket = "T",
  CruiseTicket = "C",
  HotelBooking = "H",
}

export interface PurchaseOrder {
  orderId: number;
  status: PurchaseStatus;
  type: PurchaseType;
}

@Injectable({ providedIn: "root" })
export class PurchaseOrderService {
  private orders: PurchaseOrder[] = [];
  private nextOrderId = 1;

  startOrResumeOrder(type: PurchaseType, orderId?: number): PurchaseOrder {
    const existingOrder = orderId
      ? this.orders.find(
          (order) =>
            order.orderId === orderId &&
            order.type === type &&
            order.status === PurchaseStatus.Open
        )
      : undefined;

    if (existingOrder) {
      return existingOrder;
    }

    const order: PurchaseOrder = {
      orderId: this.nextOrderId++,
      status: PurchaseStatus.Open,
      type,
    };
    this.orders.push(order);
    return order;
  }

  startOrResumeOpenOrder(type: PurchaseType): PurchaseOrder {
    const openOrder = this.orders.find(
      (order) =>
        order.type === type && order.status === PurchaseStatus.Open
    );

    if (openOrder) {
      return openOrder;
    }

    const order: PurchaseOrder = {
      orderId: this.nextOrderId++,
      status: PurchaseStatus.Open,
      type,
    };
    this.orders.push(order);
    return order;
  }

  getOrders(): PurchaseOrder[] {
    return this.orders.filter(
      (order) =>
        order.status === PurchaseStatus.Open ||
        order.status === PurchaseStatus.Completed
    );
  }

  getOrder(orderId: number): PurchaseOrder | undefined {
    return this.orders.find((order) => order.orderId === orderId);
  }

  completeOrder(orderId: number): boolean {
    const order = this.getOrder(orderId);
    if (!order || order.status !== PurchaseStatus.Open) {
      return false;
    }

    order.status = PurchaseStatus.Completed;
    return true;
  }
}
