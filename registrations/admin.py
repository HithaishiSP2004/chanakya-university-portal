from django.contrib import admin
from .models import InquiryRegistration

@admin.register(InquiryRegistration)
class InquiryRegistrationAdmin(admin.ModelAdmin):
    list_display = ('student_name', 'email', 'phone', 'course_interested', 'consent', 'registered_at')
    list_filter = ('consent', 'course_interested')
    search_fields = ('student_name', 'email', 'phone')
    readonly_fields = ('registered_at',)
    ordering = ('-registered_at',)
