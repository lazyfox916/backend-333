const authModel = require("./auth.model");
const productModel = require("./product.model");
const productImageModel = require("./productImages.model");

authModel.hasMany(productModel, {
  foreignKey: "createdBy",
  as: "products",
});

productModel.belongsTo(authModel, {
  foreignKey: "createdBy",
  as: "createdByUser",
});

productModel.hasMany(productImageModel, {
  foreignKey: "productId",
  as: "productImages",
});

productImageModel.belongsTo(productModel, {
  foreignKey: "productId",
  as: "productImages",
});
