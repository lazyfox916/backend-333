const authModel = require("../model/auth.model");
const productModel = require("../model/product.model");
const productImageModel = require("../model/productImages.model");

const createProductController = async (req, res) => {
  try {
    let data = req.body;

    const createdBy = req.id;

    data = {
      createdBy: createdBy,
      ...data,
    };

    const result = await productModel.create(data);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const listProductController = async (req, res) => {
  try {
    const data = await productModel.findAll({
      include: [
        {
          model: authModel,
          as: "createdByUser",
          attributes: ["name", "email"],
        },
        {
          model: productImageModel,
          as: "productImages",
          attributes: ["id", "imageUrl"],
        },
      ],
    });

    res.status(200).json({
      message: "Product fetched successfully",
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const listProductByIdController = async (req, res) => {
  try {
    const id = req.params.id;

    const result = await productModel.findByPk(id);

    res.status(200).json({
      message: `Detail of product ${result.name}`,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const updateProductController = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;

    const result = await productModel.update(data, { where: { id: id } });
    x;
    res.status(200).json({
      message: "Product Updated Successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const deleteProductController = async (req, res) => {
  try {
    const id = req.params.id;

    console.log(id);

    const result = await productModel.destroy({
      where: { id: id },
    });

    res.status(200).json({
      message: "Product Deleted Successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const uploadProductImageController = async (req, res) => {
  try {
    const productId = req.params.productId;
    const file = req.file;

    const result = await productImageModel.create({
      productId: productId,
      imageUrl: `http://localhost:9000/${file.path}`,
    });

    res.status(200).json({
      message: "File uploaded",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  createProductController,
  listProductController,
  listProductByIdController,
  updateProductController,
  deleteProductController,
  uploadProductImageController,
};
