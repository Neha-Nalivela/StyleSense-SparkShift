const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const styleRoute = require("./routes/styleRoute");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/style", styleRoute);

// MongoDB optional connection
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));
}

app.listen(5000, () =>
  console.log("Backend running on port 5000")
);
