import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";
import Order from "./order.model.js";

export class Payment extends Model {
  [x: string]: any;
  public id!: string;
  public orderId!: string;
  public amount!: number;
  public method!: "stripe" | "paypal" | "card" | "bank_transfer";
  public status!: "pending" | "completed" | "failed" | "refunded";
  public transactionId?: string;
  public paymentDetails?: Record<string, any>;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Payment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Order,
        key: "id",
      },
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    method: {
      type: DataTypes.ENUM("stripe", "paypal", "card", "bank_transfer"),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "completed", "failed", "refunded"),
      defaultValue: "pending",
    },
    transactionId: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
    paymentDetails: {
      type: DataTypes.JSONB,
      defaultValue: {},
    },
  },
  {
    sequelize,
    tableName: "payments",
    timestamps: true,
  }
);

Payment.belongsTo(Order, { foreignKey: "orderId" });

export default Payment;