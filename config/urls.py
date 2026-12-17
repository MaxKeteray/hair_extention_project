from django.contrib import admin
from django.urls import path, include


urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('apps.main.urls')),
    path('portfolio/', include('apps.portfolio.urls')),
    path('about/', include('apps.about.urls')),
    path('services/', include('apps.services.urls')),
    path('booking/', include('apps.booking.urls')),
    path('request-received/', include('apps.booking.urls'))
]

