const User = require("../model/User.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail.js");


const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
       
  });
}


// Register a new user
const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();


    const user = await User.create({ username, email, verificationCode, password: hashedPassword });
    
    if(user) {
    const message = 'Hello,\nThank you for registering. Your account is ready to use.';

    await sendEmail(email, "Welcome to ApnaVaas, Your OTP for Email Verification", message);

      res.status(201).json({
        id: user.id,
        username: user.username,
        email: user.email,
        roles: user.roles,
        verificationCode: user.verificationCode,
        token: generateToken(user.id),
      });
    }
   else {
    res.status(400).json({ message: "Invalid user data" });
   }


} catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// Login user
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {

      res.json({
        id: user.id,
        username: user.username,
        email: user.email,
        roles: user.roles,
        verificationCode: user.verificationCode,
        token: generateToken(user.id),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    console.error("Error logging in user:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getUsers = async (req, res) => {
  try { 
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { registerUser, loginUser, getUsers };
