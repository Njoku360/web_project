from django.contrib import admin
from .models import UserProfile

# Register your models here.
@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'profile_picture', 'bio', 'phone']
    search_fields = ['user__username', 'user_email']
    list_filter = ['user__is_active', 'user__is_staff']
