
import uuid

from django.db import transaction
from django.utils import timezone

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from tasks.models import Task, TaskStatus
from payments.models import Payment, PaymentStatus
from payments.serializers import PaymentSerializer


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def createPayment(request, task_id):

    if request.user.role != "REQUESTER":
        return Response(
            {"error": "Only requesters can make payments"},
            status=status.HTTP_403_FORBIDDEN
        )

    with transaction.atomic():

        try:
            task = Task.objects.select_for_update().get(
                id=task_id,
                created_by=request.user
            )
        except Task.DoesNotExist:
            return Response(
                {"error": "Task not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if task.task_status != TaskStatus.COMPLETED:
            return Response(
                {"error": "Payment is allowed only after task completion"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not task.accepted_by:
            return Response(
                {"error": "No helper assigned to this task"},
                status=status.HTTP_400_BAD_REQUEST
            )

        payment, created = Payment.objects.get_or_create(
            task=task,
            defaults={
                "payer": request.user,
                "receiver": task.accepted_by,
                "amount": task.price
            }
        )

        if not created:
            return Response(
                {"error": "Payment already exists for this task"},
                status=status.HTTP_400_BAD_REQUEST
            )

    return Response(
        PaymentSerializer(payment).data,
        status=status.HTTP_201_CREATED
    )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def processMockPayment(request, payment_id):

    with transaction.atomic():

        try:
            payment = Payment.objects.select_for_update().get(
                id=payment_id,
                payer=request.user
            )
        except Payment.DoesNotExist:
            return Response(
                {"error": "Payment not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if payment.status != PaymentStatus.PENDING:
            return Response(
                {"error": "Payment has already been processed"},
                status=status.HTTP_400_BAD_REQUEST
            )

        payment.status = PaymentStatus.SUCCESS
        payment.transaction_id = f"MOCK-{uuid.uuid4().hex[:12].upper()}"
        payment.paid_at = timezone.now()

        payment.save(
            update_fields=[
                "status",
                "transaction_id",
                "paid_at"
            ]
        )

    return Response(
        PaymentSerializer(payment).data,
        status=status.HTTP_200_OK
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def myPayments(request):

    if request.user.role != "HELPER":
        return Response(
            {"error": "Only helpers can view received payments"},
            status=status.HTTP_403_FORBIDDEN
        )

    payments = Payment.objects.filter(
        receiver=request.user
    ).select_related(
        "task",
        "payer",
        "receiver"
    )

    serializer = PaymentSerializer(
        payments,
        many=True
    )

    return Response(serializer.data)
