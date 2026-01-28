const express = require("express");
const cors = require("cors");
const drugs = require("./data/drugs.json");

const app = express();
app.use(cors());

app.get("/api/drugs", (req, res) => {
  res.json(drugs);
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
