const { Router } = require("express");
const {
  createProductController,
  listProductController,
  listProductByIdController,
  updateProductController,
  deleteProductController,
  uploadProductImageController,
} = require("../controller/product.controller");
const isAuthenticated = require("../middleware/isAuthenticated");
const isAuthorized = require("../middleware/isAuthorized");
const { productUpload } = require("../lib/multer");

const productRouter = Router();

productRouter.post(
  "/create",
  isAuthenticated,
  isAuthorized(["admin", "superadmin"]),
  createProductController,
);
productRouter.get("/list-all", listProductController);
productRouter.get("/list/:id", listProductByIdController);
productRouter.patch("/update/:id", updateProductController);
productRouter.delete(
  "/delete/:id",
  isAuthenticated,
  isAuthorized(["admin"]),
  deleteProductController,
  productRouter.post(
    "/upload/:productId",
    productUpload.single("files"),
    uploadProductImageController,
  ),
);

module.exports = productRouter;
