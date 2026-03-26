from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ServicesViewset

router = DefaultRouter()
router.register(r'', ServicesViewset)

urlpatterns = [
    path('', include(router.urls))
]