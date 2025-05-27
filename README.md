# MediGuide 🩺

MediGuide is an AI-powered healthcare assistant that helps users:

- Detect possible diseases via symptom input or image upload
- Get guidance (treatment, do’s/don’ts) for each condition
- Book appointments with doctors

## 🔧 Tech Stack
- **Frontend**: React + Material UI
- **Backend**: Django + Django REST Framework
- **AI**: PyTorch (VGG16 model for skin disease detection)

## 🚀 Features
- Upload image for disease detection
- Enter symptoms to get possible diseases
- Dynamic treatment + guidance display
- Book appointments with doctors
- Responsive card-style UI with animations

## 📦 Setup

### Backend (Django)
```bash
cd mediguide-backend
python -m venv .venv
source .venv/bin/activate  # or .venv\Scripts\activate on Windows
pip install -r requirements.txt
python manage.py runserver

### Frontend 
cd mediguide-frontend
npm install
npm start
