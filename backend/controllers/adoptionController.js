const Adoption = require("../models/Adoption");
const Pet = require("../models/Pet");

// User applies for adoption
exports.applyAdoption = async (req, res) => {
  try {
    const { petId } = req.body;   

    if (!petId) {
      return res.status(400).json({ message: "Pet ID is required" });
    }

    const pet = await Pet.findById(petId);
    if (!pet) {
      return res.status(404).json({ message: "Pet not found" });
    }

    if (pet.status === "Adopted") {
      return res.status(400).json({ message: "Pet already adopted" });
    }

    const adoption = await Adoption.create({
      user: req.user._id,
      pet: petId,
      status: "Pending",
    });

    res.status(201).json(adoption);
  } catch (error) {
    console.error("Apply adoption error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// User: get their own adoptions
exports.getUserAdoptions = async (req, res) => {
  try {
    const adoptions = await Adoption.find({ user: req.user._id }).populate("pet");
    res.json(adoptions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: get all adoptions
exports.getAllAdoptions = async (req, res) => {
  try {
    const adoptions = await Adoption.find()
      .populate("user", "name email")
      .populate("pet");
    res.json(adoptions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: update adoption status
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const adoption = await Adoption.findById(req.params.id);
    if (!adoption) {
      return res.status(404).json({ message: "Adoption not found" });
    }

    // update adoption status
    adoption.status = status;
    await adoption.save();

    // update pet status SAFELY
    if (status === "Approved") {
      await Pet.findByIdAndUpdate(adoption.pet, {
        status: "Adopted",
      });
    }

    if (status === "Rejected") {
      await Pet.findByIdAndUpdate(adoption.pet, {
        status: "Available",
      });
    }

    res.json({ message: "Adoption status updated successfully" });
  } catch (error) {
    console.error("Update status error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


