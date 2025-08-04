import User from "../models/userModels.js";


export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password -refreshToken");  // password and rf not come in output
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
};


export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password -refreshToken");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user", error: err.message });
  }
};


export const updateUserRole = async (req, res) => {
  const { roles } = req.body;

  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.roles = roles;
    await user.save();

    res.json({ message: "User roles updated", user });
  } catch (err) {
    res.status(500).json({ message: "Error updating user role", error: err.message });
  }
};


export const deleteUser = async (req, res) => {
  try {
    const result = await User.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user", error: err.message });
  }
};
