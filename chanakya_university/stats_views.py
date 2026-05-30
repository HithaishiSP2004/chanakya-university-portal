from rest_framework.views import APIView
from rest_framework.response import Response
from university.models import Course, Faculty
from facilities.models import Hostel, Transport
from django.db.models import Sum


class StatsView(APIView):
    """
    Returns real counts pulled live from the database.
    GET /api/stats/
    """
    def get(self, request):
        courses_count = Course.objects.count()
        faculty_count = Faculty.objects.count()
        total_hostel_rooms = Hostel.objects.aggregate(total=Sum('total_rooms'))['total'] or 0
        transport_count = Transport.objects.count()

        return Response({
            'courses': courses_count,
            'faculty': faculty_count,
            'hostel_rooms': total_hostel_rooms,
            'bus_routes': transport_count,
        })
