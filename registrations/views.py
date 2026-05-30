from rest_framework import generics
from rest_framework.authentication import SessionAuthentication
from .models import InquiryRegistration
from .serializers import InquiryRegistrationSerializer

# This fixes the CSRF 403 error when submitting the popup form
class CsrfExemptSessionAuthentication(SessionAuthentication):
    def enforce_csrf(self, request):
        return  # Skip CSRF check for REST API endpoints

class InquiryRegistrationView(generics.CreateAPIView):
    queryset = InquiryRegistration.objects.all()
    serializer_class = InquiryRegistrationSerializer
    authentication_classes = (CsrfExemptSessionAuthentication,)
