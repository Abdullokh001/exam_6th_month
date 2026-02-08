import { Router } from "express";
import * as cartController from "../controllers/cart.controller.js";
import { auth_middleware } from "../middlewares/auth.middleware.js";

const cart_routes = Router();

cart_routes.get("/", auth_middleware, cartController.get_cart);
cart_routes.get("/count", auth_middleware, cartController.get_cart_count);
cart_routes.post("/add", auth_middleware, cartController.add_to_cart);
cart_routes.put("/:cartId", auth_middleware, cartController.update_cart_item);
cart_routes.delete("/:cartId", auth_middleware, cartController.remove_from_cart);
cart_routes.delete("/", auth_middleware, cartController.clear_cart);

export default cart_routes;