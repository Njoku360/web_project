
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .serializers import ContactSerializer
from .models import ContactSubmission

# Create your views here.

class ContactViewset(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = ContactSerializer

    def get_queryset(self):
        queryset = ContactSubmission.objects.filter(user=self.request.user)
        unread = self.request.query_params.get('unread', None)
        if unread:
            queryset = queryset.filter(is_read=False)
        return queryset

    from rest_framework.decorators import action
    from rest_framework.response import Response

    @action(detail=True, methods=['patch'])
    def mark_as_read(self, request, pk=None):
        contact = self.get_object()
        contact.is_read = True
        contact.save(user=self.request.user)
        return Response({'status': 'marked as read'})

    @action(detail=False, methods=['get'])
    def unread_count(self, response):
        count = ContactSubmission.objects.filter(is_read=False).count()
        return Response({'unread_count': count})


# Create your views here.
