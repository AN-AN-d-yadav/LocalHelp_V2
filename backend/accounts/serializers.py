
from rest_framework import serializers
from accounts.models import User


class UserSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "password",
            "role",
        ]


class ProfileUpdateSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            "username",
            "email",
            "profile_picture",
        ]


class PasswordChangeSerializer(serializers.Serializer):

    current_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True)

    def validate_current_password(self, value):

        user = self.context['request'].user

        if not user.check_password(value):
            raise serializers.ValidationError(
                "Current password is incorrect."
            )

        return value

    def validate_new_password(self, value):

        if len(value) < 8:
            raise serializers.ValidationError(
                "Password must contain at least 8 characters."
            )

        return value


class HelperLocationSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            "current_latitude",
            "current_longitude",
        ]

class HelperAvailabilitySerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            "is_available",
        ]