import { Router } from "express";
import * as orderController from "../controllers/order.controller.js";
import { auth_middleware, admin_middleware } from "../middlewares/auth.middleware.js";

const order_routes = Router();

order_routes.post("/", auth_middleware, orderController.create_order);
order_routes.get("/", auth_middleware, orderController.get_orders);
order_routes.get("/stats", admin_middleware, orderController.get_order_stats);
order_routes.get("/:id", auth_middleware, orderController.get_order_by_id);
order_routes.put("/:id", admin_middleware, orderController.update_order_status);
order_routes.delete("/:id", auth_middleware, orderController.cancel_order);

export default order_routes;