from decimal import Decimal
from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import permissions, status, views
from rest_framework.response import Response

from shop.models import ProductVariant
from .models import Order, OrderItem
from .serializers import OrderSerializer
from payments.services import initialize_paystack_transaction


class CurrentCartView(views.APIView):
	permission_classes = [permissions.IsAuthenticated]

	def get(self, request):
		order, _ = Order.objects.get_or_create(user=request.user, status=Order.Status.CART)
		return Response(OrderSerializer(order).data)

	@transaction.atomic
	def post(self, request):
		order, _ = Order.objects.get_or_create(user=request.user, status=Order.Status.CART)
		variant_id = request.data.get("variant_id")
		quantity = int(request.data.get("quantity", 1))
		variant = get_object_or_404(ProductVariant.objects.select_related("product", "size"), pk=variant_id)
		if quantity < 1:
			return Response({"detail": "Quantity must be at least 1"}, status=400)
		if quantity > variant.stock:
			return Response({"detail": "Insufficient stock"}, status=400)

		item, created = OrderItem.objects.get_or_create(
			order=order,
			variant=variant,
			defaults={
				"product_name_snapshot": variant.product.name,
				"size_name_snapshot": variant.size.name,
				"unit_price": variant.product.effective_price,
				"quantity": 0,
			},
		)
		item.quantity = quantity if created else item.quantity + quantity
		if item.quantity > variant.stock:
			return Response({"detail": "Insufficient stock"}, status=400)
		item.save()
		order.recalc_totals()
		return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class UpdateCartItemView(views.APIView):
	permission_classes = [permissions.IsAuthenticated]

	@transaction.atomic
	def patch(self, request, item_id: int):
		order = get_object_or_404(Order, user=request.user, status=Order.Status.CART)
		item = get_object_or_404(OrderItem.objects.select_related("variant__product", "variant__size"), pk=item_id, order=order)
		quantity = int(request.data.get("quantity", item.quantity))
		if quantity < 1:
			item.delete()
			order.recalc_totals()
			return Response(OrderSerializer(order).data)
		if quantity > item.variant.stock:
			return Response({"detail": "Insufficient stock"}, status=400)
		item.quantity = quantity
		item.save()
		order.recalc_totals()
		return Response(OrderSerializer(order).data)

	def delete(self, request, item_id: int):
		order = get_object_or_404(Order, user=request.user, status=Order.Status.CART)
		item = get_object_or_404(OrderItem, pk=item_id, order=order)
		item.delete()
		order.recalc_totals()
		return Response(OrderSerializer(order).data)


class CheckoutView(views.APIView):
	permission_classes = [permissions.IsAuthenticated]

	def post(self, request):
		order = get_object_or_404(Order, user=request.user, status=Order.Status.CART)
		if order.subtotal <= 0 or order.items.count() == 0:
			return Response({"detail": "Cart is empty"}, status=400)
		# Compute totals (shipping could be dynamic; using zero as default here)
		order.recalc_totals()
		amount_kobo = int(Decimal(order.total) * 100)
		init = initialize_paystack_transaction(order=order, email=request.user.email or "guest@example.com", amount_kobo=amount_kobo)
		if not init["ok"]:
			return Response({"detail": init.get("error", "Payment init failed")}, status=400)
		order.status = Order.Status.PENDING
		order.reference = init["reference"]
		order.save(update_fields=["status", "reference", "updated_at"])
		return Response({"authorization_url": init["authorization_url"], "reference": init["reference"]})


class OrderHistoryView(views.APIView):
	permission_classes = [permissions.IsAuthenticated]

	def get(self, request):
		orders = Order.objects.filter(user=request.user).exclude(status=Order.Status.CART).order_by("-created_at")
		return Response(OrderSerializer(orders, many=True).data)
