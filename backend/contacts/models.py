from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class ContactSubmission(models.Model):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('contacted', 'Contacted'),
        ('quoted', 'Quoted'),
        ('closed', 'Closed'),
    ]

    # models to create the database
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    project_type = models.CharField(max_length=100)
    budget_range = models.CharField(max_length=100)
    timeline = models.CharField(max_length=100)
    message = models.TextField
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    time_of_submission = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-time_of_submission']

    def __str__(self):
        return f'{self.name} owns the project-{self.project_type}'

