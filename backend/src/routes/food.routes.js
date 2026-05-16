const express = require("express");
const router = express.Router();
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
});

const authMiddleware = require("../middlewares/auth.middleware");
const foodController = require("../controllers/food.controller");

// Post /api/food/ [protected route for food partner]
router.post(
  "/",
  authMiddleware.authFoodPartnerMiddleware,
  upload.single("video"),
  foodController.createFood,
);

// Get /api/food/ [public route to get all food items]
router.get("/", authMiddleware.authUserMiddleware, foodController.getFoodItems);

module.exports = router;
