import User from "../models/User.js";

const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

const getUser = async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  res.json(user);
};

const updateUser = async (req, res) => {
  const { name, email } = req.body;
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { name, email },
    { new: true }
  );
  res.json(user);
};

const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};

export { getAllUsers, getUser, updateUser, deleteUser };
