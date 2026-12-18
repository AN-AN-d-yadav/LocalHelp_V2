
from django.urls import path
from payments import views

urlpatterns = [
    path(
        'create/<int:task_id>/',
        views.createPayment,
        name='create_payment'
    ),
    path(
        'process/<int:payment_id>/',
        views.processMockPayment,
        name='process_mock_payment'
    ),
    path(
        'my-payments/',
        views.myPayments,
        name='my_payments'
    ),
]
