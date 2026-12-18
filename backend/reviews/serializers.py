
from rest_framework import serializers
from reviews.models import Review


class ReviewSerializer(serializers.ModelSerializer):

    reviewer_username = serializers.CharField(
        source="reviewer.username",
        read_only=True
    )

    helper_username = serializers.CharField(
        source="helper.username",
        read_only=True
    )

    task_title = serializers.CharField(
        source="task.title",
        read_only=True
    )

    class Meta:
        model = Review
        fields = [
            "id",
            "task",
            "task_title",
            "reviewer",
            "reviewer_username",
            "helper",
            "helper_username",
            "rating",
            "comment",
            "created_at"
        ]

        read_only_fields = [
            "id",
            "task",
            "reviewer",
            "helper",
            "created_at"
        ]
