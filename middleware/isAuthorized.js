const authModel = require("../model/auth.model");

const isAuthorized = (roles) => {
  return async (req, res, next) => {
    try {
      const id = req.id;

      const user = await authModel.findByPk(id);

      if (!roles.includes(user.role)) {
        return res.status(403).json({
          message: "You are not authorized to perform this action",
        });
      }
      next();
    } catch (error) {
      res.status(403).json({
        message: "You are not authorized to perform this action",
      });
    }
  };
};

module.exports = isAuthorized;
