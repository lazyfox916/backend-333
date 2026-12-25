const { postgres } = require("../config/database");
const { hashPassword, comparePassword } = require("../lib/bcrypt");
const { signToken, verifyToken } = require("../lib/jwt");
const sendMail = require("../lib/nodemailer");
const authModel = require("../model/auth.model");

const registerController = async (req, res) => {
  const t = await postgres.transaction();
  try {
    let data = req.body;

    const hashedPassword = await hashPassword(data.password);

    data = {
      ...data,
      password: hashedPassword,
    };

    const emailExists = await authModel.findOne({
      where: { email: data.email },
    });

    if (emailExists) {
      throw new Error("Account with this email already exists.");
    }

    const result = await authModel.create(data, {
      transaction: t,
    });

    let payload = {
      id: result.id,
      email: result.email,
      name: result.name,
      type: "verify",
    };

    const token = signToken(payload, "30m");

    await sendMail({
      to: data.email,
      subject: "Welcome to backend",
      html: `<h1>Welcome User</h1> <p>You are registered successfully</p> <br/> <a href=http://localhost:9000/auth/verify?token=${token}>Click</a>`,
    });

    await await t.commit();

    res.status(201).json({
      message: "Account Registered Successfully",
      data: result,
      token: token,
    });
  } catch (error) {
    await await t.rollback();
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const verifyUserController = async (req, res) => {
  try {
    const token = req.query.token;

    const verifiedToken = verifyToken(token);

    const result = await authModel.update(
      { isVerified: true },
      {
        where: {
          id: verifiedToken.id,
        },
      },
    );

    res.status(200).json({
      message: "User verified successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error verifying user",
      error: error.message,
    });
  }
};

const loginController = async (req, res, next) => {
  try {
    const data = req.body;

    const emailExists = await authModel.findOne({
      where: { email: data.email },
    });

    if (!emailExists) {
      const error = new Error("Invalid Credentials");
      error.statusCode = 400;

      return next(error);
    }

    if (emailExists.isVerified !== true) {
      throw new Error("Please verify your email first");
    }

    const isValidPassword = await comparePassword(
      data.password,
      emailExists.password,
    );

    if (!isValidPassword) {
      throw new Error("Invalid Credentials");
    }

    const accessPayload = {
      id: emailExists.id,
      name: emailExists.name,
      email: emailExists.email,
      type: "access",
    };

    const refreshPayload = {
      id: emailExists.id,
      name: emailExists.name,
      email: emailExists.email,
      type: "refresh",
    };

    const accessToken = signToken(accessPayload, "10m");
    const refreshToken = signToken(refreshPayload, "30d");

    res.status(200).json({
      message: "Login Successfull",
      accessToken: accessToken,
      refreshToken: refreshToken,
      data: emailExists,
    });
  } catch (error) {
    next(error);
  }
};

const resendController = async (req, res) => {
  try {
    const email = req.body.email;

    const result = await authModel.findOne({ email });

    let payload = {
      id: result.id,
      name: result.name,
      email: result.email,
    };

    const token = await signToken(payload);

    await sendMail({
      to: email,
      subject: "Resnd Email",
      html: `<h1>Welcome User</h1> <p>You are registered successfully</p> <br/> <a href=http://localhost:9000/auth/verify?token=${token}>Click</a>`,
    });
  } catch (error) {
    res.status(500).json({
      message: "Resent email successfully",
    });
  }
};

const forgotPasswordController = async (req, res) => {
  try {
    const email = req.body.email;

    const isValidUser = await authModel.findOne({ where: { email: email } });

    if (!isValidUser) {
      throw new Error(
        "Account with this email doesnt exist. Please register first",
      );
    }

    let payload = {
      id: isValidUser.id,
      email: isValidUser.email,
      name: isValidUser.name,
    };

    const token = signToken(payload);

    await sendMail({
      to: email,
      subject: "Forgot password?",
      html: `<h1>You Reset Password URL: </h1> <br/> <a href=http://localhost:9000/auth/reset-password?token=${token}>Reset Password</a>`,
    });

    res.status(200).json({
      message: "Reset password email sent successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const resetPasswordController = async (req, res) => {
  try {
    const token = req.query.token;
    const password = req.body.password;

    const isValidToken = verifyToken(token);

    if (!isValidToken) {
      throw new Error("Invalid Token");
    }

    const result = await authModel.update(
      { password: password },
      {
        where: {
          id: isValidToken.id,
        },
      },
    );

    res.status(200).json({
      message: "Password reset sucessffull",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const updatePasswordController = async (req, res) => {
  try {
    const data = req.body;

    const id = req.id;

    const user = await authModel.findByPk(id);

    const comparedPassword = await comparePassword(
      data.oldPassword,
      user.password,
    );

    if (!comparedPassword) {
      throw new Error("Old password is invalid");
    }

    const hashedPassword = await hashPassword(data.newPassword);

    const result = await authModel.update(
      { password: hashedPassword },
      {
        where: { id: id },
      },
    );

    res.status(200).json({
      message: "Password updated sucessfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const refreshTokenController = async (req, res) => {
  try {
    const token = req.body.refreshToken;

    const isValidToken = verifyToken(token);

    if (!isValidToken) {
      throw new Error("Invalid Token");
    }

    if (isValidToken.type !== "refresh") {
      throw new Error("Invalid refresh token");
    }

    let accessPayload = {
      id: isValidToken.id,
      name: isValidToken.name,
      email: isValidToken.email,
      type: "access",
    };

    let refreshPayload = {
      id: isValidToken.id,
      name: isValidToken.name,
      email: isValidToken.email,
      type: isValidToken.type,
    };

    const accessToken = signToken(accessPayload, "15m");
    const refreshToken = signToken(refreshPayload, "30d");

    res.status(200).json({
      message: "Token refreshed",
      accessToken: accessToken,
      refreshToken: refreshToken,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const deleteUserController = async (req, res) => {
  try {
    const id = req.id;

    const result = await authModel.destroy({
      where: { id: id },
    });

    res.status(200).json({
      message: "User deleted succesfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

module.exports = {
  registerController,
  loginController,
  verifyUserController,
  resendController,
  forgotPasswordController,
  resetPasswordController,
  updatePasswordController,
  refreshTokenController,
  deleteUserController,
};
