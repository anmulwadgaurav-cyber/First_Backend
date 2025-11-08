require("dotenv").config();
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

/*
| Term / Function    | Meaning                                                |
| ------------------ | ------------------------------------------------------ |
| `require()`        | Imports external modules in Node.js                    |
| `dotenv`           | Loads environment variables from `.env`                |
| `express()`        | Creates an app instance (your web server)              |
| `app.get()`        | Defines a route for HTTP GET requests                  |
| `req`              | Request data (URL, query, headers, etc.)               |
| `res`              | Response object used to send data back                 |
| `res.send()`       | Sends response (string, HTML, object, etc.)            |
| `app.listen()`     | Starts the server and begins listening for requests    |
| `process.env.PORT` | Port number read from environment variables            |
| `port = 4000`      | Fallback static port if no environment variable is set |

*/
