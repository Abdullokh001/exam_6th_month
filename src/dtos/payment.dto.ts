export class CreatePaymentDTO {
  orderId: string;
  amount: number;
  method: "stripe" | "paypal" | "card" | "bank_transfer";

  constructor(data: any) {
    this.orderId = data.orderId || "";
    this.amount = Number(data.amount) || 0;
    this.method = data.method || "card";
  }

  validate(): string | null {
    if (!this.orderId) return "Order ID is required";
    if (this.amount <= 0) return "Amount must be greater than 0";
    const validMethods = ["stripe", "paypal", "card", "bank_transfer"];
    if (!validMethods.includes(this.method)) return "Invalid payment method";
    return null;
  }

  toDatabase() {
    return {
      orderId: this.orderId,
      amount: this.amount,
      method: this.method,
      status: "pending",
    };
  }
}

export class ResponsePaymentDTO {
  id: string;
  orderId: string;
  amount: number;
  method: string;
  status: string;
  transactionId?: string;
  createdAt: Date;

  constructor(payment: any) {
    this.id = payment.id;
    this.orderId = payment.orderId;
    this.amount = payment.amount;
    this.method = payment.method;
    this.status = payment.status;
    this.transactionId = payment.transactionId;
    this.createdAt = payment.createdAt;
  }

  toJSON() {
    return {
      id: this.id,
      orderId: this.orderId,
      amount: this.amount,
      method: this.method,
      status: this.status,
      transactionId: this.transactionId,
      createdAt: this.createdAt,
    };
  }
}