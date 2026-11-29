const express = require("express");

const app = express();

app.get("/", (req, res) => {
  return res.send("AOA From Home Page");
});

app.get("/about", (req, res) => {
  return res.send(`AOA ${req.query.name}`);
});

app.listen(8000, () => console.log("Server Started!"));
