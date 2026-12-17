
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from tasks.serializers import TaskCreateSerializer


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def createTask(request):

    if request.user.role != "REQUESTER":
        return Response(
            {"error": "Only requesters can create tasks"},
            status=status.HTTP_403_FORBIDDEN
        )

    serializer = TaskCreateSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(created_by=request.user)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


