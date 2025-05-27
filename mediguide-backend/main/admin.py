from django.contrib import admin
from .models import Symptom, Disease
from django.contrib import admin
from .models import Doctor, Appointment

admin.site.register(Doctor)
admin.site.register(Appointment)


admin.site.register(Symptom)
admin.site.register(Disease)
