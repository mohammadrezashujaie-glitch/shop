const express = require("express");
const Product = require("../models/Product");
const { isAuth, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/admin", isAuth, isAdmin, async (req, res) => {
  const products = await Product.find();
  res.render("admin", { products });
});

router.get("/admin/add", isAuth, isAdmin, (req, res) => {
  res.render("add-product");
});

router.post("/admin/add", isAuth, isAdmin, async (req, res) => {
  await Product.create(req.body);
  res.redirect("/admin");
});

module.exports = router;