
from django.urls import path
from messaging import views

urlpatterns = [
    path('', views.myConversations, name='my_conversations'),
    path(
        '<int:conversation_id>/messages/',
        views.chatHistory,
        name='chat_history'
    ),
    path(
    '<int:conversation_id>/read/',
    views.markMessagesRead,
    name='mark_messages_read'
),
]
