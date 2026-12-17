
from django.urls import path
from tasks import views

urlpatterns = [
    path('create/', views.createTask, name='create_task'),
]
