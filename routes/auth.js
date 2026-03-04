const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");

const router = express.Router();

router.get("/register", (req, res) => res.render("register"));
router.get("/login", (req, res) => res.render("login"));

router.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 12);
  await User.create({
    username: req.body.username,
    email: req.body.email,
    password: hashed
  });
  res.redirect("/login");
});

router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.redirect("/login");

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.redirect("/login");

  req.session.userId = user._id;
  req.session.role = user.role;

  res.redirect("/");
});

router.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

module.exports = router;