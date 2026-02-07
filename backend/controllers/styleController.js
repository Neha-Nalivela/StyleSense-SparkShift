const axios = require("axios");
const FormData = require("form-data");

exports.analyzeStyle = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const formData = new FormData();
    formData.append("image", req.file.buffer, "image.jpg");

    // Call Python AI service
    const response = await axios.post(
      "http://localhost:8000/analyze",
      formData,
      {
        headers: formData.getHeaders()
      }
    );

    res.json(response.data);

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "AI processing failed" });
  }
};
