from rest_framework import serializers
from .models import Category, Size, Product, ProductVariant, ProductImage


class CategorySerializer(serializers.ModelSerializer):
	class Meta:
		model = Category
		fields = ["id", "name", "slug", "icon"]


class SizeSerializer(serializers.ModelSerializer):
	class Meta:
		model = Size
		fields = ["id", "name", "order_index"]


class ProductImageSerializer(serializers.ModelSerializer):
	class Meta:
		model = ProductImage
		fields = ["id", "image", "alt_text", "is_primary", "order_index"]


class ProductVariantSerializer(serializers.ModelSerializer):
	size = SizeSerializer(read_only=True)
	size_id = serializers.PrimaryKeyRelatedField(queryset=Size.objects.all(), source="size", write_only=True)

	class Meta:
		model = ProductVariant
		fields = ["id", "size", "size_id", "stock"]
		read_only_fields = ["id", "size", "stock"]


class ProductSerializer(serializers.ModelSerializer):
	category = CategorySerializer(read_only=True)
	category_id = serializers.PrimaryKeyRelatedField(queryset=Category.objects.all(), source="category", write_only=True)
	images = ProductImageSerializer(many=True, read_only=True)
	variants = ProductVariantSerializer(many=True, read_only=True)
	effective_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

	class Meta:
		model = Product
		fields = [
			"id",
			"name",
			"slug",
			"description",
			"category",
			"category_id",
			"gender",
			"age_range",
			"price",
			"discount_price",
			"effective_price",
			"is_active",
			"created_at",
			"updated_at",
			"images",
			"variants",
		]
		read_only_fields = ["id", "slug", "created_at", "updated_at", "images", "variants", "effective_price"]