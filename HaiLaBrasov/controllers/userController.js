const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password)
    return res.status(400).send("Eroare, lipsesc informatii");

  const existingUser = await User.findOne({ email });
  if (existingUser)
    return res
      .status(400)
      .send("Exista deja un utilizator cu aceasta adresa de e-mail");

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role,
  });
  if (user)
    return res.status(201).json({
      _id: user._id,
      name,
      email,
      role,
    });
  else return res.status(500).send("Eroare");
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).send("Lipsesc date de conectare");

  const foundUser = await User.findOne({ email });

  if (!foundUser) return res.status(401).send("Acest utilizator nu exista");

  const passwordMatches = await bcrypt.compare(password, foundUser.password);
  if (!passwordMatches)
    return res.status(401).send("Credentialele nu sunt corecte");

  const token = generateToken(foundUser._id);

  return res.status(200).json({
    _id: foundUser._id,
    name: foundUser.name,
    email: foundUser.email,
    role: foundUser.role,
    token,
  });
};

const getProfile = async (req, res) => {
  return res.status(200).send({
    name: req.user.name,
    role: req.user.role,
  });
};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
};
