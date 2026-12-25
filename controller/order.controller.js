const orderModel = require("../model/order.model");

const createOrderController = async (req, res) => {
  try {
    const data = req.body;

    const result = await orderModel.create(data);

    res.status(201).json({
      message: "Product created successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

module.exports = createOrderController;
