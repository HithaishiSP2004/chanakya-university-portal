from django.urls import path
from .views import HostelListView, TransportListView

urlpatterns = [
    path('hostel/', HostelListView.as_view(), name='hostel-list'),
    path('transport/', TransportListView.as_view(), name='transport-list'),
]
