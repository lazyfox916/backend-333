const jwt = require("jsonwebtoken");
const { SECRET_KEY } = require("../config/env");

const signToken = (payload, expiryTime) => {
  const result = jwt.sign(payload, SECRET_KEY, { expiresIn: expiryTime });
  return result;
};

const verifyToken = (token) => {
  try {
    const result = jwt.verify(token, SECRET_KEY);
    return result;
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports = { signToken, verifyToken };
