from django.db import models
from django.urls import reverse

# Create your models here.

class Service(models.Model):
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, blank=True, help_text="Auto-generated from title if left blank")
    description = models.TextField()
    image = models.ImageField(upload_to='services/', null=True, blank=True)
    icon_class = models.CharField(max_length=100)
    order = models.PositiveIntegerField(default=0, blank=False, null=False)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title
    
    def get_service_url(self):
        return reverse('service_detail', kwargs={'slug': self.slug})  


class ServiceBullet(models.Model):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name='bullets')
    text = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.service.title} - {self.text}"