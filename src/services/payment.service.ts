import Payment from "../models/payment.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
import { CreatePaymentDTO } from "../dtos/payment.dto.js";

export class PaymentService {
  async createPayment(userId: string, dto: CreatePaymentDTO) {
    const order = await Order.findByPk(dto.orderId);

    if (!order || order.userId !== userId) {
      throw new Error("Order not found");
    }

    if (order.paymentStatus === "paid") {
      throw new Error("Order already paid");
    }

    const payment = await Payment.create({
      orderId: dto.orderId,
      amount: dto.amount,
      method: dto.method,
      status: "completed",
      transactionId: `TXN-${Date.now()}`,
    } as any);

    await order.update({ paymentStatus: "paid", status: "confirmed" });

    return payment;
  }

  async getPayment(userId: string, paymentId: string) {
    const payment = await Payment.findByPk(paymentId, {
      include: [Order],
    });

    if (!payment) {
      throw new Error("Payment not found");
    }

    const order = payment.Order as any;
    if (order.userId !== userId) {
      throw new Error("Unauthorized");
    }

    return payment;
  }

  async refundPayment(userId: string, paymentId: string) {
    const payment = await Payment.findByPk(paymentId, {
      include: [Order],
    });

    if (!payment) {
      throw new Error("Payment not found");
    }

    const order = payment.Order as any;
    if (order.userId !== userId) {
      throw new Error("Unauthorized");
    }

    if (payment.status === "refunded") {
      throw new Error("Payment already refunded");
    }

    for (const item of order.items) {
      const product = await Product.findByPk(item.product_id);
      if (product) {
        product.stock += item.quantity;
        await product.save();
      }
    }

    await payment.update({ status: "refunded" });
    await order.update({ paymentStatus: "refunded", status: "cancelled" });

    return payment;
  }

  async getPaymentStats() {
    const totalPayments = await Payment.count();
    const totalAmount = await Payment.sum("amount", {
      where: { status: "completed" },
    });
    const completedPayments = await Payment.count({
      where: { status: "completed" },
    });

    return {
      totalPayments,
      totalAmount: totalAmount || 0,
      completedPayments,
      successRate: totalPayments > 0 ? (completedPayments / totalPayments) * 100 : 0,
    };
  }
}

export default new PaymentService();