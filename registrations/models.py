from django.db import models
from university.models import Course

class InquiryRegistration(models.Model):
    student_name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    course_interested = models.ForeignKey(Course, on_delete=models.SET_NULL, null=True, related_name='inquiries')
    consent = models.BooleanField(default=False)
    registered_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student_name} - {self.email}"
