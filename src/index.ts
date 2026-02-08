import "dotenv/config";
import { env } from "./config/env.js";
import sequelize from "./config/database.js";
import app from "./app.js";

const PORT = Number(env.PORT) || 3000;

const startServer = async () => {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");

    // Sync models
    await sequelize.sync({ alter: false });
    console.log("✅ Models synchronized");

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📍 http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error starting server:", error);
    process.exit(1);
  }
};

startServer();