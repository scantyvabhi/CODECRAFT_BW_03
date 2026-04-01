const User = require("../models/User");
const validator = require("validator");

// CREATE USER
exports.createUser = async (req, res) => {
  const { name, email, age } = req.body;

  if (!validator.isEmail(email)) {
    return res.status(400).json({ message: "Invalid email" });
  }

  const user = await User.create(req.body);
  res.status(201).json(user);
};

// GET ALL USERS
exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// GET USER BY ID
exports.getUserById = async (req, res) => {
  const user = await User.findOne({ id: req.params.id }).select("-password");

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

// UPDATE USER
exports.updateUser = async (req, res) => {
  const user = await User.findOneAndUpdate(
    { id: req.params.id },
    req.body,
    { new: true }
  );

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

// DELETE USER
exports.deleteUser = async (req, res) => {
  const user = await User.findOneAndDelete({ id: req.params.id });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User deleted" });
};