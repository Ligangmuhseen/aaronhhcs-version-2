from django.urls import path
from . import views

urlpatterns = [
    
    path('',views.home,name='home'),
    path('contact/',views.contact,name='contact'),
    path('submit-form/', views.submit_form, name='submit_form'),
    path('about/',views.about,name='about'),
    path('services/',views.services,name='services'),
    path('service/<slug:slug>/',views.service_detail,name='service_detail'),
    path('faqs/',views.faqs,name='faqs'),

]    