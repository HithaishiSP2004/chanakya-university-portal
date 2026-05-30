from rest_framework import serializers
from .models import Hostel, Transport
from university.models import Course

class CourseNestedSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = ['id', 'name', 'specialization']

class HostelSerializer(serializers.ModelSerializer):
    course = CourseNestedSerializer(read_only=True)

    class Meta:
        model = Hostel
        fields = ['id', 'room_type', 'total_rooms', 'available_rooms', 'course']

class TransportSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transport
        fields = '__all__'
