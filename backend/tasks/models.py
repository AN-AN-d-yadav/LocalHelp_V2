
from django.conf import settings
from django.db import models
from django.db.models import Q
from django.core.validators import MinValueValidator


class TaskStatus(models.TextChoices):
    OPEN = "OPEN", "Open"
    ACCEPTED = "ACCEPTED", "Accepted"
    COMPLETION_PENDING = "COMPLETION_PENDING", "Completion Pending"
    COMPLETED = "COMPLETED", "Completed"
    CANCELLED = "CANCELLED", "Cancelled"


class TaskCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = "Task Categories"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Task(models.Model):
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="created_tasks"
    )

    accepted_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="accepted_tasks",
        null=True,
        blank=True
    )

    title = models.CharField(max_length=200)
    description = models.TextField()

    category = models.ForeignKey(
        TaskCategory,
        on_delete=models.PROTECT,
        related_name="tasks"
    )

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(0)]
    )

    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True
    )

    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True
    )

    location_address = models.CharField(
        max_length=255,
        blank=True
    )

    task_status = models.CharField(
        max_length=25,
        choices=TaskStatus.choices,
        default=TaskStatus.OPEN
    )

    cancel_reason = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    accepted_at = models.DateTimeField(null=True, blank=True)
    cancelled_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["task_status", "created_at"]),
            models.Index(fields=["created_by", "created_at"]),
        ]
        constraints = [
            models.CheckConstraint(
                condition=Q(price__gte=0),
                name="task_price_non_negative"
            ),
        ]

    def __str__(self):
        return self.title


class TaskCompletionOTP(models.Model):
    task = models.OneToOneField(
        Task,
        on_delete=models.CASCADE,
        related_name="completion_otp"
    )

    otp_hash = models.CharField(max_length=128)
    expires_at = models.DateTimeField()

    attempts = models.PositiveSmallIntegerField(default=0)
    is_verified = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    verified_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Completion OTP for Task #{self.task_id}"


class TaskDispatch(models.Model):

    task = models.OneToOneField(
        Task,
        on_delete=models.CASCADE,
        related_name="dispatch"
    )

    started_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()

    current_radius = models.PositiveSmallIntegerField(default=1)

    original_fare = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    current_fare = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    is_active = models.BooleanField(default=True)
    helper_assigned = models.BooleanField(default=False)


class TaskOffer(models.Model):

    class OfferStatus(models.TextChoices):
        PENDING = "PENDING", "Pending"
        ACCEPTED = "ACCEPTED", "Accepted"
        REJECTED = "REJECTED", "Rejected"
        EXPIRED = "EXPIRED", "Expired"

    task = models.ForeignKey(
        Task,
        on_delete=models.CASCADE,
        related_name="offers"
    )

    helper = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="task_offers"
    )

    status = models.CharField(
        max_length=20,
        choices=OfferStatus.choices,
        default=OfferStatus.PENDING
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["task", "helper"],
                name="unique_task_helper_offer"
            )
        ]

    def __str__(self):
        return f"Offer for Task #{self.task_id} - {self.helper.username}"