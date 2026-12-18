from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer

from notifications.models import Notification


def send_notification(recipient, title, message):

    notification = Notification.objects.create(
        recipient=recipient,
        title=title,
        message=message
    )

    channel_layer = get_channel_layer()

    async_to_sync(channel_layer.group_send)(
        f"user_{recipient.id}",
        {
            "type": "send_notification",
            "title": title,
            "message": message,
            "created_at": notification.created_at.isoformat()
        }
    )

    return notification