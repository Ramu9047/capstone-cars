from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse

# Simple static pages using tiny view lambdas
def about_view(request):
    return HttpResponse('<h1>About Us</h1><p>Capstone Cars project.</p>')

def contact_view(request):
    return HttpResponse('<h1>Contact Us</h1><p>contact@capstone.example</p>')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('about/', about_view, name='about'),
    path('contact/', contact_view, name='contact'),
    path('api/sentiment/', include('cars.sentiment_urls')),
]
