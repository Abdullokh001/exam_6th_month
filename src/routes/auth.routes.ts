import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";
import { auth_middleware } from "../middlewares/auth.middleware.js";

const auth_routes = Router();

auth_routes.post("/register", authController.register);
auth_routes.post("/login", authController.login);
auth_routes.post("/refresh-token", authController.refresh_token);
auth_routes.get("/profile", auth_middleware, authController.get_profile);
auth_routes.put("/profile", auth_middleware, authController.update_profile);
auth_routes.post("/logout", auth_middleware, authController.logout);

export default auth_routes;