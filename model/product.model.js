const { DataTypes } = require("sequelize");
const { postgres } = require("../config/database");

const productModel = postgres.define(
  "products",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    brand: {
      type: DataTypes.ENUM(["nike", "puma", "adidas"]),
      allowNull: true,
    },
    createdBy: {
      type: DataTypes.UUID,
      references: {
        model: "auths",
        key: "id",
      },
      allowNull: true,
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    paranoid: true,
  },
);

module.exports = productModel;
