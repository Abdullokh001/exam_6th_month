export class CreateOrderDTO {
  items: Array<{
    productId: string;
    quantity: number;
  }>;
  shippingAddress: {
    address: string;
    city: string;
    country: string;
    postalCode: string;
  };
  notes?: string;

  constructor(data: any) {
    this.items = data.items || [];
    this.shippingAddress = data.shippingAddress || {};
    this.notes = data.notes;
  }

  validate(): string | null {
    if (!this.items || this.items.length === 0) return "Order must have at least one item";
    if (!this.shippingAddress.address) return "Shipping address is required";
    if (!this.shippingAddress.city) return "City is required";
    if (!this.shippingAddress.country) return "Country is required";
    if (!this.shippingAddress.postalCode) return "Postal code is required";
    return null;
  }

  toDatabase() {
    return {
      items: this.items,
      shippingAddress: this.shippingAddress,
      notes: this.notes,
    };
  }
}

export class UpdateOrderStatusDTO {
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";

  constructor(data: any) {
    this.status = data.status;
  }

  validate(): string | null {
    const validStatuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
    if (!validStatuses.includes(this.status)) {
      return "Invalid status";
    }
    return null;
  }
}

export class ResponseOrderDTO {
  id: string;
  userId: string;
  orderNumber: string;
  items: any[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  status: string;
  paymentStatus: string;
  shippingAddress: any;
  createdAt: Date;

  constructor(order: any) {
    this.id = order.id;
    this.userId = order.userId;
    this.orderNumber = order.orderNumber;
    this.items = order.items;
    this.subtotal = order.subtotal;
    this.shippingCost = order.shippingCost;
    this.tax = order.tax;
    this.total = order.total;
    this.status = order.status;
    this.paymentStatus = order.paymentStatus;
    this.shippingAddress = order.shippingAddress;
    this.createdAt = order.createdAt;
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      orderNumber: this.orderNumber,
      items: this.items,
      subtotal: this.subtotal,
      shippingCost: this.shippingCost,
      tax: this.tax,
      total: this.total,
      status: this.status,
      paymentStatus: this.paymentStatus,
      shippingAddress: this.shippingAddress,
      createdAt: this.createdAt,
    };
  }
}