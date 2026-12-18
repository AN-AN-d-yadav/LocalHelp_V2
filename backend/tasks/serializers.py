
from rest_framework import serializers
from tasks.models import Task


class TaskCreateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Task
        fields = [
            "title",
            "description",
            "category",
            "price",
            "latitude",
            "longitude",
            "location_address",
        ]


class TaskListSerializer(serializers.ModelSerializer):

    class Meta:
        model = Task
        fields = "__all__"


class TaskDetailSerializer(serializers.ModelSerializer):

    class Meta:
        model = Task
        fields = "__all__"
