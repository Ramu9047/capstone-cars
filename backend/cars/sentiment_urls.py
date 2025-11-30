# backend/cars/sentiment_urls.py
from django.urls import path
from django.http import JsonResponse

def sentiment_view(request):
    text = request.GET.get('text', '')
    if not text:
        return JsonResponse({'error': 'text query param required'}, status=400)
    low = text.lower()
    if any(w in low for w in ['good','great','excellent','love']):
        result = 'positive'
    elif any(w in low for w in ['bad','terrible','awful','hate']):
        result = 'negative'
    else:
        result = 'neutral'
    return JsonResponse({'text': text, 'sentiment': result})

urlpatterns = [
    path('', sentiment_view),
]
