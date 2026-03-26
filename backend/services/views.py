from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .serializers import ServicesSerializer
from .models import Service

# Create your views here.

class ServicesViewset(viewsets.ModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServicesSerializer

    def get_queryset(self):
        queryset = Service.objects.all()
        popular = self.request.query_params.get('popular', None)
        if popular:
            queryset = queryset.filter(is_popular=True)
        return queryset

    @action(detail=True, methods=['patch'])
    def mark_featured(self, request, pk=None):
        service = self.get_object()
        service.is_popular = True
        service.save()
        serializer = self.get_serializer(service)
        return Response(serializer.data)




