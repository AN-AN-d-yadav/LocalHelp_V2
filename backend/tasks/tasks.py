from celery import shared_task
from django.utils import timezone
from tasks.models import TaskDispatch


@shared_task
def update_dispatch_radius():

    dispatches = TaskDispatch.objects.filter(
        is_active=True,
        helper_assigned=False
    )

    for dispatch in dispatches:
        elapsed_time = (
            timezone.now() - dispatch.started_at
        ).total_seconds()

        if elapsed_time >= 90:
            dispatch.is_active = False

        elif elapsed_time >= 60:
            dispatch.current_radius = 10

        elif elapsed_time >= 30:
            dispatch.current_radius = 5

        dispatch.save()