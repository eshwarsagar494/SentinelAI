const PORT = 5000;
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Threat = require("./models/Threat");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/sentinelai")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.get("/", (req, res) => {
  res.send("SentinelAI Backend Running");
});
app.get("/add-threat", async (req, res) => {  try {

    const newThreat = new Threat({
      ipAddress: "192.168.1.100",
      threatType: "Brute Force",
      severity: "High",
      status: "Blocked",
    });

    await newThreat.save();

    res.send("Threat Saved");

  } catch (error) {
    console.log(error);
  }
});
app.get("/threats", async (req, res) => {
  try {

    const threats = await Threat.find();

    res.json(threats);

  } catch (error) {
    console.log(error);
  }
});
app.get("/create-user", async (req, res) => {
  try {
    const user = new User({
      email: "admin@sentinelai.com",
      password: "admin123",
    });

    await user.save();

    res.send("User Created");
  } catch (error) {
    console.log(error);
  }
});
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email,
      password,
    });

    if (user) {
      res.send("Login Success");
    } else {
      res.send("Invalid Credentials");
    }

  } catch (error) {
    console.log(error);
  }
});
app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.send("User Already Exists");
    }

    const user = new User({
      email,
      password,
    });

    await user.save();

    res.send("Registration Success");

  } catch (error) {
    console.log(error);
  }
});
app.get("/test-register", async (req, res) => {
  const user = new User({
    email: "test@test.com",
    password: "123456",
  });

  await user.save();

  res.send("Test User Created");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});