from django.shortcuts import render
from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .serializers import ProjectSerializer
from rest_framework.permissions import IsAuthenticated
from .models import Project

# Create your views here.

class ProjectViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = ProjectSerializer

    def get_queryset(self):
        queryset = Project.objects.filter(user=self.request.user)
        featured = self.request.query_params.get('featured', None)
        if featured:
            queryset = queryset.filter(featured=True)
        return queryset

    @action(detail=True, methods=['patch'])
    def mark_featured(self, request, pk=None):
        project = self.get_object()
        project.featured = True
        project.save(user=self.request.user)
        serializer = self.get_serializer(project)
        return Response(serializer.data)




