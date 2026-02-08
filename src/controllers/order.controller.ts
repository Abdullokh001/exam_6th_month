import { Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/auth.middleware.js";
import { CreateOrderDTO, UpdateOrderStatusDTO, ResponseOrderDTO } from "../dtos/order.dto.js";
import orderService from "../services/order.service.js";

export const create_order = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const dto = new CreateOrderDTO(req.body);
    const error = dto.validate();
    if (error) {
      return res.status(400).send({
        success: false,
        message: error,
      });
    }

    const order = await orderService.createOrder(req.user.userId, dto);
    const response = new ResponseOrderDTO(order);

    res.status(201).send({
      success: true,
      message: "Order created successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

export const get_orders = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const { orders, pagination } = await orderService.getOrders(req.user.userId, page, limit);

    const response = orders.map((o) => new ResponseOrderDTO(o).toJSON());

    res.status(200).send({
      success: true,
      message: "Orders retrieved successfully",
      data: response,
      pagination,
    });
  } catch (error: any) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

export const get_order_by_id = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const { id } = req.params;

    const order = await orderService.getOrderById(req.user.userId, id);
    const response = new ResponseOrderDTO(order);

    res.status(200).send({
      success: true,
      message: "Order retrieved successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(404).send({
      success: false,
      message: error.message,
    });
  }
};

export const update_order_status = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const dto = new UpdateOrderStatusDTO(req.body);

    const error = dto.validate();
    if (error) {
      return res.status(400).send({
        success: false,
        message: error,
      });
    }

    const order = await orderService.updateOrderStatus(id, dto);
    const response = new ResponseOrderDTO(order);

    res.status(200).send({
      success: true,
      message: "Order status updated",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

export const cancel_order = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const { id } = req.params;

    const order = await orderService.cancelOrder(req.user.userId, id);
    const response = new ResponseOrderDTO(order);

    res.status(200).send({
      success: true,
      message: "Order cancelled successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

export const get_order_stats = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const stats = await orderService.getOrderStats();

    res.status(200).send({
      success: true,
      message: "Order statistics retrieved",
      data: stats,
    });
  } catch (error: any) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};