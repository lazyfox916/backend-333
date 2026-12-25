const bcrypt = require("bcrypt");

const hashPassword = async (password) => {
  const result = await bcrypt.hash(password, 10);
  return result;
};

const comparePassword = async (plainPassword, hashedPassword) => {
  const result = await bcrypt.compare(plainPassword, hashedPassword);
  return result;
};

module.exports = { hashPassword, comparePassword };
