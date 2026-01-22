const express = require("express");
const router = express.Router();
const multer = require("multer");
const Pet = require("../models/Pet");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); 
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// Add Pet route
router.post("/add-pet", upload.single("image"), async (req, res) => {
  try {
    const { name, type, breed, age } = req.body;
    const image = req.file ? req.file.filename : null;

    const pet = new Pet({ name, type, breed, age, image });
    await pet.save();

    res.status(201).json({ success: true, pet });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const { search = "", page = 1, limit = 6 } = req.query;

    const query = {
      $or: [
        { name: { $regex: search, $options: "i" } },
        { breed: { $regex: search, $options: "i" } },
      ],
    };

    const pets = await Pet.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Pet.countDocuments(query);

    res.json({ pets, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch pets" });
  }
});

module.exports = router;
