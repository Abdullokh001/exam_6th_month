import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";

export class Product extends Model {
  public id!: string;
  public name!: string;
  public slug!: string;
  public description!: string;
  public price!: number;
  public discountPrice?: number;
  public stock!: number;
  public sku!: string;
  public images!: string[];
  public specs?: Record<string, any>;
  public rating!: number;
  public reviewCount!: number;
  public isActive!: boolean;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Product.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    discountPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    sku: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    images: {
      type: DataTypes.JSONB,
      defaultValue: [],
    },
    specs: {
      type: DataTypes.JSONB,
      defaultValue: {},
    },
    rating: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    reviewCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: "products",
    timestamps: true,
  }
);

export default Product;