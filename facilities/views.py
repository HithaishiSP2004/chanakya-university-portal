from rest_framework import generics
from .models import Hostel, Transport
from .serializers import HostelSerializer, TransportSerializer

class HostelListView(generics.ListAPIView):
    queryset = Hostel.objects.select_related('course').all()
    serializer_class = HostelSerializer

class TransportListView(generics.ListAPIView):
    queryset = Transport.objects.all()
    serializer_class = TransportSerializer
