
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from accounts.models import User
from accounts.serializers import UserSerializer, ProfileUpdateSerializer , PasswordChangeSerializer , HelperLocationSerializer , HelperAvailabilitySerializer
from tasks.models import TaskDispatch, TaskOffer

@api_view(['POST'])
def registerUser(request):

    serializer = UserSerializer(data=request.data)

    if serializer.is_valid():

        user = User.objects.create_user(
            username=serializer.validated_data['username'],
            email=serializer.validated_data['email'],
            password=serializer.validated_data['password'],
            role=serializer.validated_data['role']
        )

        return Response(
            UserSerializer(user).data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def userProfile(request):

    profile_picture = None

    if request.user.profile_picture:
        profile_picture = request.build_absolute_uri(
            request.user.profile_picture.url
        )

    return Response({
        "id": request.user.id,
        "username": request.user.username,
        "email": request.user.email,
        "role": request.user.role,
        "profile_picture": profile_picture
    })


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def updateProfile(request):

    serializer = ProfileUpdateSerializer(
        request.user,
        data=request.data,
        partial=True
    )

    if serializer.is_valid():

        serializer.save()

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def changePassword(request):

    serializer = PasswordChangeSerializer(
        data=request.data,
        context={'request': request}
    )

    if serializer.is_valid():

        request.user.set_password(
            serializer.validated_data['new_password']
        )

        request.user.save()

        return Response(
            {"message": "Password changed successfully."},
            status=status.HTTP_200_OK
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def updateHelperLocation(request):

    if request.user.role != "HELPER":
        return Response(
            {"error": "Only helpers can update location"},
            status=status.HTTP_403_FORBIDDEN
        )

    serializer = HelperLocationSerializer(
        request.user,
        data=request.data,
        partial=True
    )

    if serializer.is_valid():

        serializer.save()

        return Response(
            {"message": "Location updated successfully"},
            status=status.HTTP_200_OK
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )




@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def updateHelperAvailability(request):

    if request.user.role != "HELPER":
        return Response(
            {"error": "Only helpers can update availability"},
            status=status.HTTP_403_FORBIDDEN
        )

    was_available = request.user.is_available

    serializer = HelperAvailabilitySerializer(
        request.user,
        data=request.data,
        partial=True
    )

    if serializer.is_valid():

        helper = serializer.save()

        # Helper has just come online.
        if not was_available and helper.is_available:

            dispatches = TaskDispatch.objects.filter(
                is_active=True,
                helper_assigned=False
            ).select_related('task')

            for dispatch in dispatches:

                offer, created = TaskOffer.objects.get_or_create(
                    task=dispatch.task,
                    helper=helper,
                    defaults={
                        'status': TaskOffer.OfferStatus.EXPIRED
                    }
                )

                if not created and offer.status == TaskOffer.OfferStatus.PENDING:
                    offer.status = TaskOffer.OfferStatus.EXPIRED
                    offer.save(update_fields=['status'])

        # Helper has just gone offline.
        elif was_available and not helper.is_available:

            TaskOffer.objects.filter(
                helper=helper,
                status=TaskOffer.OfferStatus.PENDING
            ).update(
                status=TaskOffer.OfferStatus.EXPIRED
            )

        return Response(
            {
                "message": "Availability updated successfully",
                "is_available": helper.is_available
            },
            status=status.HTTP_200_OK
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )

