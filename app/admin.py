# Register your models here.
from django.contrib import admin
from .models import Service, ServiceBullet
from adminsortable2.admin import SortableAdminMixin

# Inline for ServiceBullet
class ServiceBulletInline(admin.TabularInline):  # or use StackedInline for a vertical layout
    model = ServiceBullet
    extra = 1  # Number of empty bullets shown by default
    min_num = 0
    max_num = 10  # Optional limit

# Admin for Service
@admin.register(Service)
class ServiceAdmin(SortableAdminMixin,admin.ModelAdmin):
    list_display = ('title', 'icon_class','order')
    search_fields = ('title', 'icon_class')
    prepopulated_fields = {"slug": ("title",)}
    
    inlines = [ServiceBulletInline]