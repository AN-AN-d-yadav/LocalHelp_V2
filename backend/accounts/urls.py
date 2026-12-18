from django.urls import path
from accounts import views
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('register/', views.registerUser, name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('profile/', views.userProfile, name='profile'),
    path('profile/update/', views.updateProfile, name='update_profile'),
    path('change-password/', views.changePassword, name='change_password'),
    path(
    'helper/location/',
    views.updateHelperLocation,
    name='update_helper_location'),
    path(
    'helper/availability/',
    views.updateHelperAvailability,
    name='update_helper_availability'),

    
]