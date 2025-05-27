from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import check_disease, predict_image_view, DoctorViewSet, DoctorDetailView, BookAppointmentView

router = DefaultRouter()
router.register(r'doctors', DoctorViewSet, basename='doctor')

urlpatterns = [
    path('', include(router.urls)),
    path('doctors/<int:pk>/', DoctorDetailView.as_view()),
    path('book/', BookAppointmentView.as_view()),
    path('check-symptoms/', check_disease),  # ✅ This will now work
    path('predict-image/', predict_image_view, name='predict-image'),
]
