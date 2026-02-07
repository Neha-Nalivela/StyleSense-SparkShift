const express = require("express");
const axios = require("axios");
const multer = require("multer");
const FormData = require("form-data");

const router = express.Router();
const upload = multer();

// Test route (keep it)
router.get("/test-ai", async (req, res) => {
  try {
    const response = await axios.get("http://127.0.0.1:8000/");
    res.json(response.data);
  } catch (err) {
    res.json({ error: "Python service not reachable" });
  }
});

// Actual AI analyze route
router.post("/analyze", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.json({ error: "No image uploaded" });
    }

    const formData = new FormData();
    formData.append("image", req.file.buffer, "image.jpg");

    const response = await axios.post(
      "http://127.0.0.1:8000/analyze",
      formData,
      { headers: formData.getHeaders() }
    );

    res.json(response.data);

  } catch (err) {
    console.log(err.message);
    res.json({ error: "AI processing failed" });
  }
});

router.post("/analyze", upload.single("image"), async (req, res) => {
  const { event, weather, gender } = req.body;

  // send to python AI service
  const response = await axios.post("http://127.0.0.1:8000/analyze", {
    event,
    weather,
    gender
  });

  res.json(response.data);
});

module.exports = router;
