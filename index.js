const express = require("express");
const { dbconnect } = require("./config/db");
const { UserModel } = require("./models/userModel");
const path = require("path");
const fs = require("fs");

const PORT = 9090;
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));


app.get("/", async (req, res) => {
  try {
    let userData = await UserModel.find({});
    console.log(userData)
    res.render("home", { userData });
  } catch (error) {
    console.log(error);
    res.render("home");
  }
});


app.post("/add", async (req, res) => {
  try {
    await UserModel.create(req.body);
    console.log("user added successfully",req.body);
  } catch (error) {
    console.log(error);
  }
  return res.redirect("/");
});


app.get("/delete/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await UserModel.findByIdAndDelete(id);
    console.log("deleted successfully");
    res.redirect("/");
  } catch (error) {
    console.log(error);
    res.redirect("/");
  }
});


app.get("/edit/:id", async (req, res) => {
  try {
    let { id } = req.params;
    let productData = await UserModel.findById({ _id: id });
    res.render("update", { productData });
  } catch (error) {
    console.log(error);
    res.redirect("/");
  }
});


app.post("/update", async (req, res) => {
  try {
    await UserModel.findByIdAndUpdate(req.body.id, req.body);
    console.log("update successfully");
    return res.redirect("/");
  } catch (error) {
    console.log(error);
    return res.redirect("/")
  }
});


app.listen(PORT, (err) => {
  if (err) {
    console.log("server is not running");
    return;
  }
  dbconnect();
  console.log("server is running ", PORT);
});
