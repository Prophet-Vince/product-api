const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier");

// Use memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Custom middleware to upload to Cloudinary
const uploadToCloudinary = (req, res, next) => {
  if (!req.file) return next();

  const stream = cloudinary.uploader.upload_stream(
    { folder: "products" },
    (error, result) => {
      if (error) return res.status(500).json({ error: error.message });
      req.file.path = result.secure_url; // attach URL
      next();
    }
  );

  streamifier.createReadStream(req.file.buffer).pipe(stream);
};

module.exports = { upload, uploadToCloudinary };
