from django.db import models

# Create your models here.

class Service(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    icon = models.CharField(max_length=100, help_text="FontAwesome icon class")
    features = models.JSONField(default=list)

    class Meta:
        ordering = ['id']
        def __str__(self):
            return self.title

