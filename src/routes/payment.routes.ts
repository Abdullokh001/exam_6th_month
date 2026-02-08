import { Router } from "express";
import * as paymentController from "../controllers/payment.controller.js";
import { auth_middleware, admin_middleware } from "../middlewares/auth.middleware.js";

const payment_routes = Router();

payment_routes.post("/", auth_middleware, paymentController.create_payment);
payment_routes.get("/stats", admin_middleware, paymentController.get_payment_stats);
payment_routes.get("/:paymentId", auth_middleware, paymentController.get_payment);
payment_routes.post("/:paymentId/refund", auth_middleware, paymentController.refund_payment);
payment_routes.post("/webhook", paymentController.webhook_payment);

export default payment_routes;