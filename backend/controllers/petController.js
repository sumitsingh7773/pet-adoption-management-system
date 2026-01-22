const Pet = require("../models/Pet");
exports.getPets = async (req, res) => {
  try {
    const { search = "", page = 1, limit = 6 } = req.query;

const pageNum = parseInt(page, 10) || 1;
const limitNum = parseInt(limit, 10) || 6;

const query = {
  $or: [
    { name: { $regex: search, $options: "i" } },
    { breed: { $regex: search, $options: "i" } }
  ]
};

const pets = await Pet.find(query)
  .skip((pageNum - 1) * limitNum)
  .limit(limitNum);

const total = await Pet.countDocuments(query);
const pages = Math.ceil(total / limitNum);

res.json({ pets, total, page: pageNum, pages });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// Get single pet by ID
exports.getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ message: "Pet not found" });
    res.json(pet);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add new pet 
exports.addPet = async (req, res) => {
  try {
    const { name, type, breed, age, gender, description, status, image } = req.body;

    const pet = await Pet.create({
      name,
      type,
      breed,
      age,
      gender,
      description,
      status,
     image: image ? `/images/${image}` : "/images/placeholder.png",
    });

    res.status(201).json(pet);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Update pet (Admin)
exports.updatePet = async (req, res) => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!pet) return res.status(404).json({ message: "Pet not found" });
    res.json(pet);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete pet (Admin)
exports.deletePet = async (req, res) => {
  try {
    const pet = await Pet.findByIdAndDelete(req.params.id);
    if (!pet) return res.status(404).json({ message: "Pet not found" });
    res.json({ message: "Pet deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
