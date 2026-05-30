from django.db import models

class Department(models.Model):
    name = models.CharField(max_length=200)
    hod_name = models.CharField(max_length=200)

    def __str__(self):
        return self.name

class Course(models.Model):
    name = models.CharField(max_length=200)
    specialization = models.CharField(max_length=200)
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='courses')

    def __str__(self):
        return f"{self.name} - {self.specialization}"

class Faculty(models.Model):
    name = models.CharField(max_length=200)
    designation = models.CharField(max_length=200)
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='faculty')
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='faculty')

    def __str__(self):
        return self.name
