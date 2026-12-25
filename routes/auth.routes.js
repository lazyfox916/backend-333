const { Router } = require("express");
const {
  registerController,
  loginController,
  verifyUserController,
  resendController,
  forgotPasswordController,
  updatePasswordController,
  resetPasswordController,
  refreshTokenController,
  deleteUserController,
} = require("../controller/auth.controller");
const isAuthenticated = require("../middleware/isAuthenticated");

const authRouter = Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.get("/verify", verifyUserController);
authRouter.post("/resend", resendController);
authRouter.post("/forgot-password", forgotPasswordController);
authRouter.patch("/reset-password", resetPasswordController);
authRouter.patch("/update-password", isAuthenticated, updatePasswordController);
authRouter.post("/refresh-token", refreshTokenController);
authRouter.delete("/delete", isAuthenticated, deleteUserController);

module.exports = authRouter;
