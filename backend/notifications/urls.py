from django.urls import path
from notifications import views

urlpatterns = [
    path('', views.myNotifications, name='my_notifications'),
    path(
        '<int:notification_id>/read/',
        views.markAsRead,
        name='mark_as_read'
    ),
]