import express from 'express';
import UserModel from '../models/user.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/register", async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const user = await UserModel.findOne({username});
        if (user) {
            return res.status(400).json("Username already exists");
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new UserModel({
            username,
            email,
            password: hashedPassword,
        });
        await newUser.save();

        res.status(201).json('User registered successfully');
    } catch (error) {
  console.error("LOGIN ERROR 👉", error);
  res.status(500).json({ message: error.message });
}

});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await UserModel.findOne({ email });

    // ❌ user not registered
    if (!user) {
      return res.status(404).json({
        message: "User not registered. Please register first.",
      });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    // ❌ wrong password
    if (!isValidPassword) {
      return res.status(401).json({
        message: "Wrong password. Please enter the correct password.",
      });
    }

    // ✅ success
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({ token });
  } catch (error) {
    console.error("LOGIN ERROR 👉", error);
    res.status(500).json({
      message: "Internal server error during login",
    });
  }
});



export { router as authRouter };
