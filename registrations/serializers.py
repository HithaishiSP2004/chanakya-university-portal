from rest_framework import serializers
from .models import InquiryRegistration

class InquiryRegistrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = InquiryRegistration
        fields = '__all__'
