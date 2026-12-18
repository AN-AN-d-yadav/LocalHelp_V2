
from django.urls import path
from tasks import views

urlpatterns = [
    path('create/', views.createTask, name='create_task'),

    path('available/', views.availableTasks, name='available_tasks'),

    path('accept/<int:task_id>/', views.acceptTask, name='accept_task'),

    path('my-tasks/', views.myTasks, name='my_tasks'),

    path('my-accepted-tasks/', views.myAcceptedTasks, name='my_accepted_tasks'),

    path('cancel/<int:task_id>/', views.cancelTask, name='cancel_task'),

    path(
    'request-completion/<int:task_id>/',
    views.requestCompletion,
    name='request_completion'),

    path(
    'verify-otp/<int:task_id>/',
    views.verifyCompletionOTP,
    name='verify_completion_otp'
),

path(
    'increase-fare/<int:task_id>/',
    views.increaseTaskFare,
    name='increase_task_fare'
),

path('my-offers/', views.myTaskOffers, name='my_task_offers'),

path(
    'reject-offer/<int:task_id>/',
    views.rejectTaskOffer,
    name='reject_task_offer'
),

path(
    'dispatch-status/<int:task_id>/',
    views.taskDispatchStatus,
    name='task_dispatch_status'
),

]
