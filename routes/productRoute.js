const express = require("express");
const { upload, uploadToCloudinary } = require("../middlewares/upload");

const router = express.Router();

const {
    createProduct,
    updateProduct,
    deleteProduct,
    getProducts,
} = require("../controllers/productController");

const { protect } = require("../middlewares/authMiddleware");
const { authorize } = require("../middlewares/roleMiddleware");

// Public
router.get("/", getProducts);

// Admin only
router.post("/", protect, authorize("admin"), upload.single("image"),  uploadToCloudinary, createProduct);
router.put("/:id", protect, authorize("admin"), updateProduct);
router.delete("/:id", protect, authorize("admin"), deleteProduct);

module.exports = router;
