export const env = {
  PORT: Number(process.env.PORT) || 3000,
  NODE_ENV: (process.env.NODE_ENV as
    | "development"
    | "production"
    | "test") || "development",

  JWT_SECRET: process.env.JWT_SECRET || "chongqirsecretkey",
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || "agarishlamasashunioqiysan",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "30d",

  DB_HOST: process.env.DB_HOST || "localhost",
  DB_PORT: Number(process.env.DB_PORT) || 5432,
  DB_NAME: process.env.DB_NAME || "exam",
  DB_USER: process.env.DB_USER || "postgres",
  DB_PASSWORD: process.env.DB_PASSWORD || "passworrd",
} as const
