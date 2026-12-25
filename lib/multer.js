const multer = require("multer");
const path = require("path");

const productStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "upload/products");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const avatarStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "upload/avatar");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const limit = {
  fileSize: 1 * 1024 * 1024, // 1mb
};

const fileFilter = (req, file, cb) => {
  const allowedExtension = [
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".svg",
    ".avif",
    ".gif",
    ".jfif",
    ".bmp",
    ".tiff",
  ];

  const fileName = file.originalname;

  const extension = path.extname(fileName);

  if (allowedExtension.includes(extension)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file extension", false));
  }
};

const productUpload = multer({
  storage: productStorage,
  limits: limit,
  fileFilter: fileFilter,
});

const avatarUpload = multer({
  storage: avatarStorage,
  limits: limit,
  fileFilter: fileFilter,
});

module.exports = {
  productUpload,
  avatarUpload,
};
