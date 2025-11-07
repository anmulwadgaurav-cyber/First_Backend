require('dotenv').config()
const express = require("express"); //require module syntax
// import express from "express" //preferable
const app = express();

const port = 4000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/youtube", (req, res) => {
  res.send("gauravanmulwad");
});

app.get("/login", (req, res) => {
  res.send("<h1>Welcome back</h1>");
});

app.get("/surprise", (req, res) => {
  res.send('<h1 style="background-color:red; color:white">Deadpool</h1>');
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
