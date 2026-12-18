
from rest_framework import serializers
from messaging.models import Message

class MessageSerializer(serializers.ModelSerializer):
    sender_username = serializers.CharField(
        source="sender.username",
        read_only=True
    )

    class Meta:
        model = Message
        fields = [
            "id",
            "sender",
            "sender_username",
            "content",
            "created_at",
            "is_read"
        ]
        read_only_fields = [
            "id",
            "sender",
            "created_at",
            "is_read"
        ]