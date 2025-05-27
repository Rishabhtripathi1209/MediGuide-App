from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser
from rest_framework.response import Response
from rest_framework import viewsets, generics, status
from rest_framework.views import APIView

from .models import Symptom, Disease, Doctor, Appointment
from .serializers import DoctorSerializer, AppointmentSerializer
from .predict import predict_image


# ✅ Symptom checker based on symptom matching with Disease model
@api_view(['POST'])
def check_disease(request):
    user_symptoms = request.data.get('symptoms', [])
    
    if not isinstance(user_symptoms, list):
        return Response({"error": "Symptoms must be provided as a list."}, status=400)

    if not user_symptoms:
        return Response({"error": "Please provide symptoms."}, status=400)

    user_symptoms_set = set(symptom.lower() for symptom in user_symptoms)
    matched_diseases = []

    for disease in Disease.objects.all():
        disease_symptoms_set = set(symptom.lower() for symptom in disease.symptoms.values_list('name', flat=True))
        match_count = len(user_symptoms_set & disease_symptoms_set)

        if match_count >= 1:
            matched_diseases.append({
                "name": disease.name,
                "match_count": match_count,
                "description": disease.description,
                "treatment": disease.treatment,
            })

    if not matched_diseases:
        return Response({"possible_diseases": []})

    matched_diseases.sort(key=lambda d: d["match_count"], reverse=True)
    return Response({"possible_diseases": matched_diseases})


# ✅ Image-based prediction endpoint (e.g., for skin disease)
@api_view(['POST'])
@parser_classes([MultiPartParser])
def predict_image_view(request):
    if 'image' not in request.FILES:
        print("❌ No image found in request")
        return Response({"error": "Please upload an image file."}, status=400)

    image_file = request.FILES['image']
    print("📸 Image received:", image_file.name)
    print("📦 Size:", image_file.size, "bytes")
    print("📂 Content-Type:", image_file.content_type)

    try:
        result = predict_image(image_file.read())
        print("✅ Prediction result:", result)
        return Response(result)
    except Exception as e:
        print("❌ Backend error during prediction:", str(e))
        return Response({"error": "Prediction failed."}, status=500)



# ✅ Doctor listing
class DoctorViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer


# ✅ Doctor detail view
class DoctorDetailView(generics.RetrieveAPIView):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer
    lookup_field = 'pk'


# ✅ Book appointment with a doctor
class BookAppointmentView(APIView):
    def post(self, request):
        serializer = AppointmentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Appointment booked successfully!"}, status=201)
        return Response(serializer.errors, status=400)
