const { verifyToken } = require("../lib/jwt");

const isAuthenticated = async (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    const error = new Error("Token is missing");
    error.statusCode = 401;

    next(error);
  }

  const validToken = token.split(" ")[1];

  const isVerifiedToken = verifyToken(validToken);

  if (isVerifiedToken.type !== "access") {
    return res.status(401).json({
      message: "Token type must be access token",
    });
  }

  if (!isVerifiedToken) {
    res.status(401).json({
      message: "Invalid Token",
    });
  }

  req.id = isVerifiedToken.id;

  next();
};

module.exports = isAuthenticated;
