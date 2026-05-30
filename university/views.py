from rest_framework import generics
from .models import Course, Faculty
from .serializers import CourseSerializer, FacultySerializer

class CourseListView(generics.ListAPIView):
    queryset = Course.objects.select_related('department').all()
    serializer_class = CourseSerializer

class FacultyByCourseView(generics.ListAPIView):
    serializer_class = FacultySerializer

    def get_queryset(self):
        course_id = self.kwargs.get('course_id')
        return Faculty.objects.select_related('department', 'course').filter(course_id=course_id)
