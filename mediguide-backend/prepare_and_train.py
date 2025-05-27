import os
import zipfile
import urllib.request
import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, models, transforms
from torch.utils.data import DataLoader

# Download ZIP from link
dataset_url = "https://github.com/entbappy/Branching-tutorial/raw/master/skin-disease-dataset.zip"
dataset_zip = "skin-disease-dataset.zip"
data_root = "skin_dataset"



# Extract dataset
if not os.path.exists(data_root):
    print("📦 Extracting dataset...")
    with zipfile.ZipFile(dataset_zip, 'r') as zip_ref:
        zip_ref.extractall(data_root)

# Image transforms
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

# Load data
dataset = datasets.ImageFolder(root=os.path.join(data_root, "train"), transform=transform)
dataloader = DataLoader(dataset, batch_size=16, shuffle=True)
class_names = dataset.classes
num_classes = len(class_names)

# Load pretrained VGG16
print("🧠 Loading VGG16...")
model = models.vgg16(pretrained=True)
for param in model.features.parameters():
    param.requires_grad = False
model.classifier[6] = nn.Linear(4096, num_classes)

# Training config
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model = model.to(device)
optimizer = optim.Adam(model.classifier.parameters(), lr=1e-4)
criterion = nn.CrossEntropyLoss()

# Train model
print("🔁 Training...")
for epoch in range(5):
    model.train()
    total, correct = 0, 0
    for images, labels in dataloader:
        images, labels = images.to(device), labels.to(device)
        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()
        _, preds = torch.max(outputs, 1)
        correct += (preds == labels).sum().item()
        total += labels.size(0)
    print(f"✅ Epoch {epoch+1}: Accuracy: {correct / total:.4f}")

# Save model
torch.save({
    'model_state_dict': model.state_dict(),
    'class_to_idx': dataset.class_to_idx
}, "vgg16_skin_disease.pt")

print("🎉 Done! Model saved as vgg16_skin_disease.pt")
