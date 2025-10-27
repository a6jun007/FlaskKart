from django.http import HttpResponse
from django.shortcuts import render
from category.models import Category
from products.models import product

def home(request):
    categories = Category.objects.all()
    products = product.objects.all().filter(is_available=True)
    context = {
        'categories': categories,
        'products': products
    }
    return render(request, 'index.html', context)