import { Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/auth.middleware.js";
import { CreatePaymentDTO, ResponsePaymentDTO } from "../dtos/payment.dto.js";
import paymentService from "../services/payment.service.js";

export const create_payment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const dto = new CreatePaymentDTO(req.body);
    const error = dto.validate();
    if (error) {
      return res.status(400).send({
        success: false,
        message: error,
      });
    }

    const payment = await paymentService.createPayment(req.user.userId, dto);
    const response = new ResponsePaymentDTO(payment);

    res.status(201).send({
      success: true,
      message: "Payment processed successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

export const get_payment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const { paymentId } = req.params;

    const payment = await paymentService.getPayment(req.user.userId, paymentId);
    const response = new ResponsePaymentDTO(payment);

    res.status(200).send({
      success: true,
      message: "Payment retrieved successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(404).send({
      success: false,
      message: error.message,
    });
  }
};

export const refund_payment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const { paymentId } = req.params;

    const payment = await paymentService.refundPayment(req.user.userId, paymentId);
    const response = new ResponsePaymentDTO(payment);

    res.status(200).send({
      success: true,
      message: "Payment refunded successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

export const get_payment_stats = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const stats = await paymentService.getPaymentStats();

    res.status(200).send({
      success: true,
      message: "Payment statistics retrieved",
      data: stats,
    });
  } catch (error: any) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

export const webhook_payment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    res.status(200).send({
      success: true,
      message: "Webhook processed",
    });
  } catch (error: any) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};