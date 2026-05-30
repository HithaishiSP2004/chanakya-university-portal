from django.urls import path
from .views import CourseListView, FacultyByCourseView

urlpatterns = [
    path('courses/', CourseListView.as_view(), name='course-list'),
    path('faculty/<int:course_id>/', FacultyByCourseView.as_view(), name='faculty-by-course'),
]
