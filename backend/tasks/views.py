
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from tasks.serializers import TaskCreateSerializer , TaskDetailSerializer , TaskListSerializer
import random
from datetime import timedelta
from django.utils import timezone
from django.contrib.auth.hashers import make_password
from django.contrib.auth.hashers import check_password
from tasks.models import TaskCompletionOTP

from tasks.models import Task
from tasks.models import TaskStatus
from tasks.serializers import TaskListSerializer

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
        serializer.save(created_by=request.user)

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

    tasks = Task.objects.filter(task_status=TaskStatus.OPEN)

    serializer = TaskListSerializer(tasks, many=True)

    return Response(serializer.data, status=status.HTTP_200_OK)


# accept task api .
# only helper can accept 
# get the data of the person that made the request . 
# check if already not applied 
# if not applied create a new application for the task . 

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def acceptTask(request, task_id):

    if request.user.role != "HELPER":
        return Response(
            {"error": "Only helpers can accept tasks"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        task = Task.objects.get(id=task_id)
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

    task.accepted_by = request.user
    task.task_status = TaskStatus.ACCEPTED
    task.accepted_at = timezone.now()
    task.save()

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

    # otp = str(random.randint(1000, 9999))
    otp = "1234"
    TaskCompletionOTP.objects.create(
    task=task,
    otp_hash=make_password(otp),
    expires_at=timezone.now() + timedelta(minutes=10))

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
