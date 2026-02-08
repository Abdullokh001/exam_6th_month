import { Router } from "express";
import * as productController from "../controllers/product.controller.js";
import { admin_middleware } from "../middlewares/auth.middleware.js";

const product_routes = Router();

product_routes.get("/", productController.get_all_products);
product_routes.get("/featured", productController.get_featured_products);
product_routes.get("/:id", productController.get_product_by_id);
product_routes.post("/", admin_middleware, productController.create_product);
product_routes.put("/:id", admin_middleware, productController.update_product);
product_routes.delete("/:id", admin_middleware, productController.delete_product);

export default product_routes;