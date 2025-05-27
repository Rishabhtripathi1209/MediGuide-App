# main/predict.py
import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image
import io

# Load the model
model_path = "vgg16_skin_disease.pt"
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

checkpoint = torch.load(model_path, map_location=device)
model = models.vgg16(pretrained=False)
model.classifier[6] = nn.Linear(4096, len(checkpoint['class_to_idx']))
model.load_state_dict(checkpoint['model_state_dict'])
model.to(device)
model.eval()

idx_to_class = {v: k for k, v in checkpoint['class_to_idx'].items()}

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

def predict_image(image_bytes):
    try:
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        img_t = transform(image).unsqueeze(0).to(device)
        with torch.no_grad():
            outputs = model(img_t)
            probs = torch.softmax(outputs, dim=1)
            confidence, predicted_idx = torch.max(probs, 1)
            return {
                "predicted_class": idx_to_class[predicted_idx.item()],
                "confidence": round(confidence.item(), 4)
            }
    except Exception as e:
        print("❌ Prediction error:", e)  # ✅ Shows real error in terminal
        return {
            "predicted_class": "Error",
            "confidence": 0.0,
            "error": str(e)
        }
