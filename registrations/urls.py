from django.urls import path
from .views import InquiryRegistrationView

urlpatterns = [
    path('register/', InquiryRegistrationView.as_view(), name='register'),
]
