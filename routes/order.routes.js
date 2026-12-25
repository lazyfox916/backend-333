const { Router } = require("express");
const createOrderController = require("../controller/order.controller");

const orderRouter = Router();

orderRouter.post("/create", createOrderController);

module.exports = orderRouter;
