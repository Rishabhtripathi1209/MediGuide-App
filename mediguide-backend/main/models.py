from django.db import models

class Symptom(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

class Disease(models.Model):
    name = models.CharField(max_length=100)
    symptoms = models.ManyToManyField(Symptom)
    description = models.TextField(blank=True, null=True)
    treatment = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name



from django.db import models

from django.db import models

class Doctor(models.Model):
    name = models.CharField(max_length=100)
    specialization = models.CharField(max_length=100)
    location = models.CharField(max_length=100)
    experience = models.IntegerField()
    bio = models.TextField()
    photo = models.ImageField(upload_to='doctor_photos/', null=True, blank=True)  # ✅ local file

    def __str__(self):
        return self.name




class Appointment(models.Model):
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE)
    date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

