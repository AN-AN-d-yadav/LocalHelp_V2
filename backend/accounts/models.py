
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    class Role(models.TextChoices):
        REQUESTER = "REQUESTER", "Requester"
        HELPER = "HELPER", "Helper"

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.REQUESTER
    )

    profile_picture = models.ImageField(
        upload_to="profile_pictures/",
        null=True,
        blank=True
    )

    current_latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True
    )

    current_longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True
    )

    is_available = models.BooleanField(default=False)

    location_updated_at = models.DateTimeField(
    null=True,
    blank=True,
    auto_now=True
)


