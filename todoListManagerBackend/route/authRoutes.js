//authroute.js
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");
const authmiddleware = require("../middleware/authMiddleware");


const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
    
  }
});


router.post("/login", async (req, res) => {
  try {
    const {email,password}=req.body;

    const user = await User.findOne({email});
    if (!user)
      return res.status(401).json({message:"Invalid credentials"});

    const isMatch=await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({message:"Invalid credentials"});

    const token =jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
    });

    res.json({ message: "Login successful" ,user: { id: user._id, name: user.name, email: user.email, role: user.role }});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/me",authmiddleware, async (req,res)=>{
const user = await User.findById(req.user.id).select("-password");
if (!user) {
  return res.status(404).json({ message: "User not found" }); 
}
res.json(user);
})


module.exports = router;
