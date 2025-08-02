require("dotenv").config();

if (!process.env.JWT_SECRET) {
  console.log("JWT_SECRET environment variable not set");
  process.exit(1);
}

const express = require("express");
const cors = require("cors");
const connectToMongo = require("./db");

const app = express();
const port = process.env.PORT || 5000;

connectToMongo();

app.use(express.json());
app.use(cors());

app.use("/api/auth", require("./routes/auth"));

app.listen(port, () => {
  console.log(`Application is listening on ${port}`);
});
