from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import viewsets, filters
from rest_framework.permissions import AllowAny

from .models import Category, Size, Product
from .serializers import CategorySerializer, SizeSerializer, ProductSerializer


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
	queryset = Category.objects.all()
	serializer_class = CategorySerializer
	permission_classes = [AllowAny]


class SizeViewSet(viewsets.ReadOnlyModelViewSet):
	queryset = Size.objects.all()
	serializer_class = SizeSerializer
	permission_classes = [AllowAny]


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
	queryset = Product.objects.filter(is_active=True).select_related("category").prefetch_related("images", "variants__size")
	serializer_class = ProductSerializer
	permission_classes = [AllowAny]
	filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
	filterset_fields = {
		"category__slug": ["exact"],
		"gender": ["exact"],
	}
	search_fields = ["name", "description", "category__name"]
	ordering_fields = ["created_at", "price", "name"]
	ordering = ["-created_at"]
