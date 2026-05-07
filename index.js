const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Docker Build CI is working successfully!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});