
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from tasks.serializers import TaskCreateSerializer, TaskDetailSerializer, TaskListSerializer , TaskOfferSerializer , TaskDispatchSerializer
from datetime import timedelta
from django.utils import timezone
from django.contrib.auth.hashers import make_password, check_password
from tasks.models import TaskCompletionOTP, Task, TaskStatus, TaskDispatch , TaskOffer
from django.db import transaction

import math

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def createTask(request):

    if request.user.role != "REQUESTER":
        return Response(
            {"error": "Only requesters can create tasks"},
            status=status.HTTP_403_FORBIDDEN
        )

    serializer = TaskCreateSerializer(data=request.data)

    if serializer.is_valid():

        with transaction.atomic():

            task = serializer.save(created_by=request.user)

            TaskDispatch.objects.create(
                task=task,
                expires_at=timezone.now() + timedelta(seconds=90),
                current_radius=1,
                original_fare=task.price,
                current_fare=task.price,
                is_active=True,
                helper_assigned=False
            )

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def availableTasks(request):

    if request.user.role != "HELPER":
        return Response(
            {"error": "Only helpers can view available tasks"},
            status=status.HTTP_403_FORBIDDEN
        )

    helper = request.user

    if helper.current_latitude is None or helper.current_longitude is None:
        return Response(
            {"error": "Please update your location first"},
            status=status.HTTP_400_BAD_REQUEST
        )

    tasks = Task.objects.filter(
        task_status=TaskStatus.OPEN,
        latitude__isnull=False,
        longitude__isnull=False,
        dispatch__is_active=True
    )

    nearby_tasks = []

    for task in tasks:
        distance = calculate_distance(
            helper.current_latitude,
            helper.current_longitude,
            task.latitude,
            task.longitude
        )

        if distance <= task.dispatch.current_radius:
            nearby_tasks.append(task)

    serializer = TaskListSerializer(nearby_tasks, many=True)

    return Response(serializer.data, status=status.HTTP_200_OK)



@api_view(['POST'])
@permission_classes([IsAuthenticated])
def acceptTask(request, task_id):

    if request.user.role != "HELPER":
        return Response(
            {"error": "Only helpers can accept tasks"},
            status=status.HTTP_403_FORBIDDEN
        )

    with transaction.atomic():

        try:
            task = Task.objects.select_for_update().get(id=task_id)
        except Task.DoesNotExist:
            return Response(
                {"error": "Task not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if task.task_status != TaskStatus.OPEN:
            return Response(
                {"error": "Task is not available"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            offer = TaskOffer.objects.get(
                task=task,
                helper=request.user,
                status=TaskOffer.OfferStatus.PENDING
            )
        except TaskOffer.DoesNotExist:
            return Response(
                {"error": "No pending offer found for this task"},
                status=status.HTTP_404_NOT_FOUND
            )

        task.accepted_by = request.user
        task.task_status = TaskStatus.ACCEPTED
        task.accepted_at = timezone.now()
        task.save()

        offer.status = TaskOffer.OfferStatus.ACCEPTED
        offer.save(update_fields=['status'])

        TaskOffer.objects.filter(
            task=task,
            status=TaskOffer.OfferStatus.PENDING
        ).exclude(
            helper=request.user
        ).update(
            status=TaskOffer.OfferStatus.EXPIRED
        )

        TaskDispatch.objects.filter(task=task).update(
            is_active=False,
            helper_assigned=True
        )

    return Response(
        TaskDetailSerializer(task).data,
        status=status.HTTP_200_OK
    )



@api_view(['GET'])
@permission_classes([IsAuthenticated])
def myTasks(request):

    if request.user.role != "REQUESTER":
        return Response(
            {"error": "Only requesters can view their tasks"},
            status=status.HTTP_403_FORBIDDEN
        )

    tasks = Task.objects.filter(created_by=request.user)

    serializer = TaskListSerializer(tasks, many=True)

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def myAcceptedTasks(request):

    if request.user.role != "HELPER":
        return Response(
            {"error": "Only helpers can view accepted tasks"},
            status=status.HTTP_403_FORBIDDEN
        )

    tasks = Task.objects.filter(accepted_by=request.user)

    serializer = TaskListSerializer(tasks, many=True)

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def cancelTask(request, task_id):

    if request.user.role != "REQUESTER":
        return Response(
            {"error": "Only requesters can cancel tasks"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        task = Task.objects.get(id=task_id, created_by=request.user)
    except Task.DoesNotExist:
        return Response(
            {"error": "Task not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if task.task_status not in [TaskStatus.OPEN, TaskStatus.ACCEPTED]:
        return Response(
            {"error": "This task cannot be cancelled"},
            status=status.HTTP_400_BAD_REQUEST
        )

    task.task_status = TaskStatus.CANCELLED
    task.cancel_reason = request.data.get('cancel_reason', '')
    task.cancelled_at = timezone.now()
    task.save()

    return Response(
        TaskDetailSerializer(task).data,
        status=status.HTTP_200_OK
    )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def requestCompletion(request, task_id):

    if request.user.role != "HELPER":
        return Response(
            {"error": "Only helpers can request completion"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        task = Task.objects.get(
            id=task_id,
            accepted_by=request.user
        )
    except Task.DoesNotExist:
        return Response(
            {"error": "Task not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if task.task_status != TaskStatus.ACCEPTED:
        return Response(
            {"error": "Task cannot be marked for completion"},
            status=status.HTTP_400_BAD_REQUEST
        )

    task.task_status = TaskStatus.COMPLETION_PENDING
    task.save()

    otp = "1234"

    TaskCompletionOTP.objects.create(
        task=task,
        otp_hash=make_password(otp),
        expires_at=timezone.now() + timedelta(minutes=10)
    )

    return Response(
        TaskDetailSerializer(task).data,
        status=status.HTTP_200_OK
    )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def verifyCompletionOTP(request, task_id):

    if request.user.role != "REQUESTER":
        return Response(
            {"error": "Only requesters can verify completion OTP"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        task = Task.objects.get(
            id=task_id,
            created_by=request.user
        )
    except Task.DoesNotExist:
        return Response(
            {"error": "Task not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if task.task_status != TaskStatus.COMPLETION_PENDING:
        return Response(
            {"error": "Task is not pending completion"},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        otp_record = TaskCompletionOTP.objects.get(task=task)
    except TaskCompletionOTP.DoesNotExist:
        return Response(
            {"error": "OTP not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if otp_record.is_verified:
        return Response(
            {"error": "OTP already verified"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if timezone.now() > otp_record.expires_at:
        return Response(
            {"error": "OTP has expired"},
            status=status.HTTP_400_BAD_REQUEST
        )

    otp = request.data.get('otp')

    if not check_password(otp, otp_record.otp_hash):
        otp_record.attempts += 1
        otp_record.save()

        return Response(
            {"error": "Invalid OTP"},
            status=status.HTTP_400_BAD_REQUEST
        )

    otp_record.is_verified = True
    otp_record.verified_at = timezone.now()
    otp_record.save()

    task.task_status = TaskStatus.COMPLETED
    task.completed_at = timezone.now()
    task.save()

    return Response(
        TaskDetailSerializer(task).data,
        status=status.HTTP_200_OK
    )


def calculate_distance(lat1, lon1, lat2, lon2):
    earth_radius = 6371  # Earth's radius in kilometers

    lat1 = math.radians(float(lat1))
    lon1 = math.radians(float(lon1))
    lat2 = math.radians(float(lat2))
    lon2 = math.radians(float(lon2))

    lat_diff = lat2 - lat1
    lon_diff = lon2 - lon1

    a = (
        math.sin(lat_diff / 2) ** 2
        + math.cos(lat1) * math.cos(lat2)
        * math.sin(lon_diff / 2) ** 2
    )

    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

    return earth_radius * c



@api_view(['POST'])
@permission_classes([IsAuthenticated])
def increaseTaskFare(request, task_id):

    try:
        dispatch = TaskDispatch.objects.select_related('task').get(
            task_id=task_id
        )
    except TaskDispatch.DoesNotExist:
        return Response(
            {"error": "Task dispatch not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    task = dispatch.task

    if task.created_by != request.user:
        return Response(
            {"error": "You cannot increase this task's fare"},
            status=status.HTTP_403_FORBIDDEN
        )

    if not dispatch.is_active or task.task_status != TaskStatus.OPEN:
        return Response(
            {"error": "Fare cannot be increased for this task"},
            status=status.HTTP_400_BAD_REQUEST
        )

    new_fare = request.data.get('fare')

    if new_fare is None:
        return Response(
            {"error": "New fare is required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        new_fare = float(new_fare)
    except (ValueError, TypeError):
        return Response(
            {"error": "Invalid fare amount"},
            status=status.HTTP_400_BAD_REQUEST
        )

    max_fare = float(dispatch.original_fare) * 1.30

    if new_fare <= float(dispatch.current_fare):
        return Response(
            {"error": "New fare must be greater than current fare"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if new_fare > max_fare:
        return Response(
            {"error": f"Maximum allowed fare is {max_fare:.2f}"},
            status=status.HTTP_400_BAD_REQUEST
        )

    dispatch.current_fare = new_fare
    dispatch.save(update_fields=['current_fare'])

    return Response(
        {
            "message": "Fare increased successfully",
            "original_fare": dispatch.original_fare,
            "current_fare": dispatch.current_fare,
            "expires_at": dispatch.expires_at
        },
        status=status.HTTP_200_OK
    )



@api_view(['GET'])
@permission_classes([IsAuthenticated])
def myTaskOffers(request):

    if request.user.role != "HELPER":
        return Response(
            {"error": "Only helpers can view task offers"},
            status=status.HTTP_403_FORBIDDEN
        )

    offers = TaskOffer.objects.filter(
        helper=request.user,
        status=TaskOffer.OfferStatus.PENDING
    ).select_related('task')

    serializer = TaskOfferSerializer(offers, many=True)

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def rejectTaskOffer(request, task_id):

    if request.user.role != "HELPER":
        return Response(
            {"error": "Only helpers can reject task offers"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        offer = TaskOffer.objects.get(
            task_id=task_id,
            helper=request.user,
            status=TaskOffer.OfferStatus.PENDING
        )
    except TaskOffer.DoesNotExist:
        return Response(
            {"error": "Pending task offer not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    offer.status = TaskOffer.OfferStatus.REJECTED
    offer.save(update_fields=['status'])

    return Response(
        {"message": "Task offer rejected successfully"},
        status=status.HTTP_200_OK
    )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def taskDispatchStatus(request, task_id):

    if request.user.role != "REQUESTER":
        return Response(
            {"error": "Only requesters can view dispatch status"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        dispatch = TaskDispatch.objects.select_related('task').get(
            task_id=task_id,
            task__created_by=request.user
        )
    except TaskDispatch.DoesNotExist:
        return Response(
            {"error": "Task dispatch not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = TaskDispatchSerializer(dispatch)

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )