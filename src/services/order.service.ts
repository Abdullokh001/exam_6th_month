import Order from "../models/order.model.js";
import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import { CreateOrderDTO, UpdateOrderStatusDTO } from "../dtos/order.dto.js";
import { generateOrderNumber } from "../utils/validators.util.js";

export class OrderService {
  async createOrder(userId: string, dto: CreateOrderDTO) {
    const cartItems = await Cart.findAll({
      where: { userId },
      include: [Product],
    });

    if (cartItems.length === 0) {
      throw new Error("Cart is empty");
    }

    let subtotal = 0;
    const orderItems = [];

    for (const cartItem of cartItems) {
      const product = cartItem.Product as any;
      const price = product.discountPrice || product.price;
      const itemTotal = price * cartItem.quantity;
      subtotal += itemTotal;

      orderItems.push({
        product_id: product.id,
        name: product.name,
        quantity: cartItem.quantity,
        price: price,
        specs: product.specs,
      });

      product.stock -= cartItem.quantity;
      await product.save();
    }

    const tax = subtotal * 0.1;
    const shippingCost = 50;
    const total = subtotal + tax + shippingCost;

    const order = await Order.create({
      userId,
      orderNumber: generateOrderNumber(),
      items: orderItems,
      subtotal,
      tax,
      shippingCost,
      total,
      shippingAddress: dto.shippingAddress,
      notes: dto.notes,
      status: "pending",
      paymentStatus: "pending",
    } as any);

    await Cart.destroy({ where: { userId } });

    return order;
  }

  async getOrders(userId: string, page: number = 1, limit: number = 10) {
    const offset = (page - 1) * limit;

    const { count, rows } = await Order.findAndCountAll({
      where: { userId },
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    return {
      orders: rows,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async getOrderById(userId: string, orderId: string) {
    const order = await Order.findByPk(orderId);

    if (!order || order.userId !== userId) {
      throw new Error("Order not found");
    }

    return order;
  }

  async updateOrderStatus(orderId: string, dto: UpdateOrderStatusDTO) {
    const order = await Order.findByPk(orderId);

    if (!order) {
      throw new Error("Order not found");
    }

    await order.update({ status: dto.status });

    return order;
  }

  async cancelOrder(userId: string, orderId: string) {
    const order = await Order.findByPk(orderId);

    if (!order || order.userId !== userId) {
      throw new Error("Order not found");
    }

    if (order.status === "delivered" || order.status === "cancelled") {
      throw new Error("Cannot cancel this order");
    }

    for (const item of order.items) {
      const product = await Product.findByPk(item.product_id);
      if (product) {
        product.stock += item.quantity;
        await product.save();
      }
    }

    await order.update({ status: "cancelled", paymentStatus: "refunded" });

    return order;
  }

  async getOrderStats() {
    const totalOrders = await Order.count();
    const totalRevenue = await Order.sum("total");
    const paidOrders = await Order.count({
      where: { paymentStatus: "paid" },
    });

    return {
      totalOrders,
      totalRevenue: totalRevenue || 0,
      paidOrders,
      conversionRate: totalOrders > 0 ? (paidOrders / totalOrders) * 100 : 0,
    };
  }
}

export default new OrderService();