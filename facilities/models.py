from django.db import models
from university.models import Course

class Hostel(models.Model):
    ROOM_TYPES = [
        ('single', 'Single'),
        ('double', 'Double'),
        ('triple', 'Triple'),
    ]
    room_type = models.CharField(max_length=20, choices=ROOM_TYPES)
    total_rooms = models.IntegerField()
    available_rooms = models.IntegerField()
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='hostels')

    def __str__(self):
        return f"{self.room_type} - {self.course.name}"

class Transport(models.Model):
    bus_number = models.IntegerField(unique=True)
    route_name = models.CharField(max_length=300)
    available_seats = models.IntegerField()

    def __str__(self):
        return f"Bus {self.bus_number} - {self.route_name}"
