
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from messaging.models import Conversation
from messaging.serializers import MessageSerializer


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def myConversations(request):

    conversations = Conversation.objects.filter(
        requester=request.user
    ) | Conversation.objects.filter(
        helper=request.user
    )

    conversations = conversations.select_related(
        'task',
        'requester',
        'helper'
    ).order_by('-created_at')

    data = []

    for conversation in conversations:
        other_user = (
            conversation.helper
            if conversation.requester == request.user
            else conversation.requester
        )

        data.append({
            "id": conversation.id,
            "task_id": conversation.task.id,
            "task_title": conversation.task.title,
            "other_user_id": other_user.id,
            "other_username": other_user.username,
            "created_at": conversation.created_at
        })

    return Response(data, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def chatHistory(request, conversation_id):

    try:
        conversation = Conversation.objects.get(
            id=conversation_id
        )
    except Conversation.DoesNotExist:
        return Response(
            {"error": "Conversation not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.user not in [
        conversation.requester,
        conversation.helper
    ]:
        return Response(
            {"error": "You do not have access to this conversation"},
            status=status.HTTP_403_FORBIDDEN
        )

    messages = conversation.messages.select_related(
        'sender'
    ).all()

    serializer = MessageSerializer(
        messages,
        many=True
    )

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def markMessagesRead(request, conversation_id):

    try:
        conversation = Conversation.objects.get(
            id=conversation_id
        )
    except Conversation.DoesNotExist:
        return Response(
            {"error": "Conversation not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.user not in [
        conversation.requester,
        conversation.helper
    ]:
        return Response(
            {"error": "You do not have access to this conversation"},
            status=status.HTTP_403_FORBIDDEN
        )

    conversation.messages.filter(
        is_read=False
    ).exclude(
        sender=request.user
    ).update(
        is_read=True
    )

    return Response(
        {"message": "Messages marked as read"},
        status=status.HTTP_200_OK
    )