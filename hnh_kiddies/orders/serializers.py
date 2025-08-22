from rest_framework import serializers

from shop.serializers import ProductVariantSerializer
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
	variant = ProductVariantSerializer(read_only=True)
	variant_id = serializers.IntegerField(write_only=True)

	class Meta:
		model = OrderItem
		fields = [
			"id",
			"variant",
			"variant_id",
			"product_name_snapshot",
			"size_name_snapshot",
			"unit_price",
			"quantity",
			"created_at",
			"updated_at",
		]
		read_only_fields = [
			"id",
			"product_name_snapshot",
			"size_name_snapshot",
			"unit_price",
			"created_at",
			"updated_at",
		]


class OrderSerializer(serializers.ModelSerializer):
	items = OrderItemSerializer(many=True, read_only=True)

	class Meta:
		model = Order
		fields = [
			"id",
			"status",
			"reference",
			"currency",
			"subtotal",
			"shipping_fee",
			"discount_total",
			"total",
			"shipping_address",
			"shipping_city",
			"shipping_state",
			"shipping_postal_code",
			"recipient_phone",
			"items",
			"created_at",
			"updated_at",
		]
		read_only_fields = ["id", "reference", "currency", "subtotal", "discount_total", "total", "created_at", "updated_at"]