from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class Project(models.Model):
    PROJECT_TYPES = [
        ('residential', 'Residential'),
        ('commercial', 'Commercial'),
        ('industrial', 'Industrial'),
        ('renovation', 'Renovation'),
    ]

    # models to create the database
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    title = models.CharField(max_length=200)
    description = models.TextField
    project_type = models.CharField(max_length=50, choices=PROJECT_TYPES)
    location = models.CharField(max_length=200)
    area = models.IntegerField(help_text="Area in square feet")
    duration_of_construction = models.CharField(max_length=100, help_text="e.g., 3 months")
    budget = models.DecimalField(max_digits=12, decimal_places=2)
    completion_date = models.DateField()
    featured = models.BooleanField(default=False)

    #Images
    main_images = models.ImageField(upload_to='projects/')
    #list of image urls
    gallery = models.JSONField(default=list, blank=True)

    # Search engine optimization
    slug = models.SlugField(unique=True)

    class Meta:
        ordering = ['-completion_date']

    def __str__(self):
        return f"{self.title} (by {self.user.username})"