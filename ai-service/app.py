from flask import Flask, request, jsonify
from flask_cors import CORS
from diffusers import StableDiffusionPipeline
import torch, base64, warnings
from io import BytesIO

# Suppress warnings for cleaner logs
warnings.filterwarnings("ignore")

app = Flask(__name__)
CORS(app)

# Detect device: GPU if available, otherwise CPU
device = "cuda" if torch.cuda.is_available() else "cpu"

# Load Stable Diffusion pipeline
pipe = StableDiffusionPipeline.from_pretrained(
    "runwayml/stable-diffusion-v1-5"
).to(device)
pipe.enable_attention_slicing()  # reduces memory usage on CPU

@app.route("/analyze", methods=["POST"])
def analyze():
    file = request.files.get("image")
    event = request.form.get("event", "casual")
    weather = request.form.get("weather", "mild")
    gender = request.form.get("gender", "Stylish")

    if not file:
        return jsonify({"error": "No image uploaded"})

    prompt = f"{gender} outfit for {event} event in {weather} weather, fashion photography"

    # Generate image safely
    with torch.no_grad():
        image = pipe(prompt).images[0]

    # Convert image to base64
    buffer = BytesIO()
    image.save(buffer, format="PNG")
    img_str = base64.b64encode(buffer.getvalue()).decode()

    return jsonify({
        "skinTone": "Medium",
        "recommendation": "Suggested outfit generated",
        "image": img_str
    })

# Run server with threading to handle multiple requests
if __name__ == "__main__":
    app.run(port=8000, threaded=True)
