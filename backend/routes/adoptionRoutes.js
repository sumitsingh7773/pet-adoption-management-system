const express = require("express");
const router = express.Router();
const {
  applyAdoption,
  getUserAdoptions,
  getAllAdoptions,
  updateStatus,
} = require("../controllers/adoptionController");

const { authMiddleware, verifyAdmin } = require("../middlewares/authMiddleware");

// USER routes
router.post("/apply", authMiddleware, applyAdoption); 
router.get("/user", authMiddleware, getUserAdoptions); 

// ADMIN routes
router.get("/", authMiddleware, verifyAdmin, getAllAdoptions); 
router.put("/:id", authMiddleware, verifyAdmin, updateStatus); 

module.exports = router;
