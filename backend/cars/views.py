from django.http import HttpResponse
from django.shortcuts import render

def index(request):
    return HttpResponse("<h1>Capstone Cars - Home</h1><p>Welcome.</p>")

def about(request):
    return HttpResponse("<h1>About Us</h1><p>Capstone Cars project.</p>")

def contact(request):
    return HttpResponse("<h1>Contact Us</h1><p>contact@capstone.example</p>")
