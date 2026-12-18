
from rest_framework import serializers
from tasks.models import Task, TaskOffer, TaskDispatch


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



class TaskOfferSerializer(serializers.ModelSerializer):

    task = TaskDetailSerializer(read_only=True)

    current_fare = serializers.DecimalField(
        source="task.dispatch.current_fare",
        max_digits=10,
        decimal_places=2,
        read_only=True
    )

    class Meta:
        model = TaskOffer
        fields = [
            "id",
            "task",
            "current_fare",
            "status",
            "created_at",
        ]


class TaskDispatchSerializer(serializers.ModelSerializer):

    class Meta:
        model = TaskDispatch
        fields = [
            "started_at",
            "expires_at",
            "current_radius",
            "original_fare",
            "current_fare",
            "is_active",
            "helper_assigned",
        ]