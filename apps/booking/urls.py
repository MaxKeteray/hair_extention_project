from django.urls import path
from . import views

urlpatterns = [
    path('booking', views.booking, name='booking'),
    path('requestReceived', views.request_received, name='requestReceived'),
]