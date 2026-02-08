import express from "express";
import { cors_middleware } from "./middlewares/cors.middleware.js";
import { error_handler_middleware, not_found_middleware } from "./middlewares/error.middleware.js";
import auth_routes from "./routes/auth.routes.js";
import product_routes from "./routes/product.routes.js";
import cart_routes from "./routes/cart.routes.js";
import order_routes from "./routes/order.routes.js";
import payment_routes from "./routes/payment.routes.js";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors_middleware);

// Routes
app.use("/api/auth", auth_routes);
app.use("/api/products", product_routes);
app.use("/api/cart", cart_routes);
app.use("/api/orders", order_routes);
app.use("/api/payments", payment_routes);

// Health check
app.get("/", (req, res) => {
  res.status(200).send({
    success: true,
    message: "🚀 E-Commerce Backend API is running",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth/*",
      products: "/api/products/*",
      cart: "/api/cart/*",
      orders: "/api/orders/*",
      payments: "/api/payments/*",
    },
  });
});

// Error handling
app.use(not_found_middleware);
app.use(error_handler_middleware);

export default app;