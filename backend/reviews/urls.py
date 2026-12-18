
from django.urls import path
from reviews import views

urlpatterns = [
    path(
        'create/<int:task_id>/',
        views.createReview,
        name='create_review'
    ),
    path(
        'helper/<int:helper_id>/',
        views.helperReviews,
        name='helper_reviews'
    ),
]
