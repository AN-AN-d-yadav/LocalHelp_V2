from datetime import timedelta

from django.conf import settings
from django.contrib.auth.hashers import make_password, check_password
from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone

from tasks.models import Task, TaskStatus, TaskCompletionOTP


# Development-only mock OTP
MOCK_COMPLETION_OTP = "1234"

OTP_EXPIRY_MINUTES = 10
MAX_OTP_ATTEMPTS = 5


# 1. CREATE TASK
@transaction.atomic
def create_task(*, requester, title, description, category, price):

    if not category.is_active:
        raise ValidationError("This task category is inactive.")

    return Task.objects.create(
        created_by=requester,
        title=title,
        description=description,
        category=category,
        price=price,
        task_status=TaskStatus.OPEN,
    )


# 2. ACCEPT TASK
@transaction.atomic
def accept_task(*, task_id, helper):

    task = Task.objects.select_for_update().get(pk=task_id)

    if task.created_by_id == helper.pk:
        raise ValidationError("You cannot accept your own task.")

    if task.task_status != TaskStatus.OPEN:
        raise ValidationError("This task is no longer available.")

    task.accepted_by = helper
    task.task_status = TaskStatus.ACCEPTED
    task.accepted_at = timezone.now()

    task.save(update_fields=[
        "accepted_by",
        "task_status",
        "accepted_at",
        "updated_at",
    ])

    return task


# 3. CANCEL TASK
@transaction.atomic
def cancel_task(*, task_id, requester, reason):

    task = Task.objects.select_for_update().get(pk=task_id)

    if task.created_by_id != requester.pk:
        raise ValidationError("You are not authorized to cancel this task.")

    if task.task_status not in [
        TaskStatus.OPEN,
        TaskStatus.ACCEPTED,
    ]:
        raise ValidationError("This task cannot be cancelled.")

    task.task_status = TaskStatus.CANCELLED
    task.cancel_reason = reason
    task.cancelled_at = timezone.now()

    task.save(update_fields=[
        "task_status",
        "cancel_reason",
        "cancelled_at",
        "updated_at",
    ])

    return task


# 4. MARK TASK COMPLETION PENDING
@transaction.atomic
def mark_completion_pending(*, task_id, helper):

    task = Task.objects.select_for_update().get(pk=task_id)

    if task.accepted_by_id != helper.pk:
        raise ValidationError("You are not authorized to complete this task.")

    if task.task_status != TaskStatus.ACCEPTED:
        raise ValidationError("Task is not in an acceptable state for completion.")

    now = timezone.now()

    TaskCompletionOTP.objects.create(
        task=task,
        otp_hash=make_password(MOCK_COMPLETION_OTP),
        expires_at=now + timedelta(minutes=OTP_EXPIRY_MINUTES),
    )

    task.task_status = TaskStatus.COMPLETION_PENDING

    task.save(update_fields=[
        "task_status",
        "updated_at",
    ])

    return task


# 5. VERIFY COMPLETION OTP
@transaction.atomic
def verify_completion_otp(*, task_id, helper, otp):

    task = Task.objects.select_for_update().get(pk=task_id)

    if task.accepted_by_id != helper.pk:
        raise ValidationError("You are not authorized to verify this task.")

    if task.task_status != TaskStatus.COMPLETION_PENDING:
        raise ValidationError("Task is not awaiting completion verification.")

    completion_otp = TaskCompletionOTP.objects.select_for_update().get(
        task=task
    )

    if completion_otp.is_verified:
        raise ValidationError("OTP has already been verified.")

    if timezone.now() >= completion_otp.expires_at:
        raise ValidationError("OTP has expired.")

    if completion_otp.attempts >= MAX_OTP_ATTEMPTS:
        raise ValidationError("Maximum OTP attempts exceeded.")

    if not check_password(otp, completion_otp.otp_hash):
        completion_otp.attempts += 1
        completion_otp.save(update_fields=["attempts"])
        return False

    now = timezone.now()

    completion_otp.is_verified = True
    completion_otp.verified_at = now
    completion_otp.save(update_fields=[
        "is_verified",
        "verified_at",
    ])

    task.task_status = TaskStatus.COMPLETED
    task.completed_at = now

    task.save(update_fields=[
        "task_status",
        "completed_at",
        "updated_at",
    ])

    return True
