
from django.db.models import Avg, Count

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from tasks.models import Task, TaskStatus
from reviews.models import Review
from reviews.serializers import ReviewSerializer


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def createReview(request, task_id):

    if request.user.role != "REQUESTER":
        return Response(
            {"error": "Only requesters can submit reviews"},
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

    if task.task_status != TaskStatus.COMPLETED:
        return Response(
            {"error": "You can review only completed tasks"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not task.accepted_by:
        return Response(
            {"error": "No helper found for this task"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if Review.objects.filter(task=task).exists():
        return Response(
            {"error": "You have already reviewed this task"},
            status=status.HTTP_400_BAD_REQUEST
        )

    rating = request.data.get("rating")
    comment = request.data.get("comment", "")

    serializer = ReviewSerializer(data={
        "rating": rating,
        "comment": comment
    })

    if serializer.is_valid():
        review = Review.objects.create(
            task=task,
            reviewer=request.user,
            helper=task.accepted_by,
            rating=serializer.validated_data["rating"],
            comment=serializer.validated_data.get("comment", "")
        )

        return Response(
            ReviewSerializer(review).data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def helperReviews(request, helper_id):

    reviews = Review.objects.filter(
        helper_id=helper_id
    ).select_related(
        "reviewer",
        "helper",
        "task"
    )

    summary = reviews.aggregate(
        average_rating=Avg("rating"),
        total_reviews=Count("id")
    )

    serializer = ReviewSerializer(
        reviews,
        many=True
    )

    return Response({
        "helper_id": helper_id,
        "average_rating": round(summary["average_rating"] or 0, 2),
        "total_reviews": summary["total_reviews"],
        "reviews": serializer.data
    })
