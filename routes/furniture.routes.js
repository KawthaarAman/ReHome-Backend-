
const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/verifyToken");
const furnitureController = require("../controllers/furniture.controller");

// Get all furniture
router.get("/", furnitureController.getAllFurniture);

// Get furniture by category
router.get("/category/:category", furnitureController.getFurnitureByCategory);

// Search furniture
router.get("/search/:keyword", furnitureController.searchFurnitureByKeyword);

// Get furniture by ID
router.get("/:id", furnitureController.getFurnitureById);

// Create furniture (logged-in users only)
router.post("/", verifyToken, furnitureController.createFurniture);

// Update furniture (logged-in users only)
router.put("/:id", verifyToken, furnitureController.updateFurniture);

// Delete furniture (logged-in users only)
router.delete("/:id", verifyToken, furnitureController.deleteFurniture);

module.exports = router;
