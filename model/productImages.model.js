const { DataTypes } = require("sequelize");
const { postgres } = require("../config/database");

const productImageModel = postgres.define("product_images", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  productId: {
    type: DataTypes.UUID,
    references: {
      model: "products",
      key: "id",
    },
    allowNull: false,
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = productImageModel;
