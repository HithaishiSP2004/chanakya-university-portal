from rest_framework import serializers
from .models import Department, Course, Faculty

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = ['id', 'name', 'hod_name']

class FacultySerializer(serializers.ModelSerializer):
    department = DepartmentSerializer(read_only=True)

    class Meta:
        model = Faculty
        fields = ['id', 'name', 'designation', 'department']

class CourseSerializer(serializers.ModelSerializer):
    department = DepartmentSerializer(read_only=True)

    class Meta:
        model = Course
        fields = ['id', 'name', 'specialization', 'department']
