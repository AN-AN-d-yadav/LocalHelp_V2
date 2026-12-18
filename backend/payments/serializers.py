
from rest_framework import serializers
from payments.models import Payment


class PaymentSerializer(serializers.ModelSerializer):

    payer_username = serializers.CharField(
        source="payer.username",
        read_only=True
    )

    receiver_username = serializers.CharField(
        source="receiver.username",
        read_only=True
    )

    task_title = serializers.CharField(
        source="task.title",
        read_only=True
    )

    class Meta:
        model = Payment
        fields = [
            "id",
            "task",
            "task_title",
            "payer",
            "payer_username",
            "receiver",
            "receiver_username",
            "amount",
            "status",
            "payment_method",
            "transaction_id",
            "created_at",
            "paid_at"
        ]

        read_only_fields = fields
