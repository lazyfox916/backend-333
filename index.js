const express = require("express");
const { connectDB } = require("./config/database");
const productRouter = require("./routes/product.routes");
const orderRouter = require("./routes/order.routes");
const authRouter = require("./routes/auth.routes");
const association = require("./model/association");
const path = require("path");
const errorHandler = require("./middleware/errorHandler");

const app = express();

connectDB();

app.use(express.json());
app.use("/upload", express.static(path.join(__dirname, "upload")));

const PORT = 9000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use("/products", productRouter);
app.use("/orders", orderRouter);
app.use("/auth", authRouter);

app.use(errorHandler);
