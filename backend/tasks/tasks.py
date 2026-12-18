
import math

from celery import shared_task
from django.utils import timezone
from django.contrib.auth import get_user_model

from tasks.models import TaskDispatch, TaskOffer
from notifications.services import send_notification


User = get_user_model()


@shared_task
def update_dispatch_radius():

    dispatches = TaskDispatch.objects.filter(
        is_active=True,
        helper_assigned=False
    ).select_related('task', 'task__created_by')

    for dispatch in dispatches:

        elapsed_time = (
            timezone.now() - dispatch.started_at
        ).total_seconds()

        # Expire dispatch after 90 seconds.
        if elapsed_time >= 90:

            dispatch.is_active = False
            dispatch.save(update_fields=['is_active'])

            TaskOffer.objects.filter(
                task=dispatch.task,
                status=TaskOffer.OfferStatus.PENDING
            ).update(
                status=TaskOffer.OfferStatus.EXPIRED
            )

            send_notification(
                dispatch.task.created_by,
                "Task dispatch expired",
                f"No helper accepted your task: {dispatch.task.title}. You can create another request."
            )

            continue

        elif elapsed_time >= 60:
            dispatch.current_radius = 10

        elif elapsed_time >= 30:
            dispatch.current_radius = 5

        dispatch.save(update_fields=['current_radius'])

        if (
            dispatch.task.latitude is None
            or dispatch.task.longitude is None
        ):
            continue

        helpers = User.objects.filter(
            role="HELPER",
            is_available=True,
            current_latitude__isnull=False,
            current_longitude__isnull=False
        )

        for helper in helpers:

            distance = calculate_distance(
                helper.current_latitude,
                helper.current_longitude,
                dispatch.task.latitude,
                dispatch.task.longitude
            )

            if distance <= dispatch.current_radius:

                offer, created = TaskOffer.objects.get_or_create(
                    task=dispatch.task,
                    helper=helper,
                    defaults={
                        'status': TaskOffer.OfferStatus.PENDING
                    }
                )

                # Send notification only when a new offer is created.
                if created:

                    send_notification(
                        helper,
                        "New task nearby",
                        f"A new task '{dispatch.task.title}' is available nearby. Current fare: ₹{dispatch.current_fare}."
                    )


def calculate_distance(lat1, lon1, lat2, lon2):

    earth_radius = 6371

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
