from django.contrib import admin
from django.shortcuts import render
from django.urls import path, include
from .stats_views import StatsView

def home(request):
    return render(request, 'home.html')

urlpatterns = [
    path('', home),
    path('admin/', admin.site.urls),
    path('api/stats/', StatsView.as_view(), name='stats'),
    path('api/', include('university.urls')),
    path('api/', include('facilities.urls')),
    path('api/', include('registrations.urls')),
]
