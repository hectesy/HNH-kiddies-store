from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _

from shop.models import ProductVariant


class Order(models.Model):
	class Status(models.TextChoices):
		CART = "cart", _("Cart")
		PENDING = "pending", _("Pending Payment")
		PAID = "paid", _("Paid")
		SHIPPED = "shipped", _("Shipped")
		DELIVERED = "delivered", _("Delivered")
		CANCELLED = "cancelled", _("Cancelled")

	user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="orders")
	status = models.CharField(max_length=20, choices=Status.choices, default=Status.CART)
	reference = models.CharField(max_length=64, blank=True, db_index=True)
	currency = models.CharField(max_length=5, default="NGN")
	subtotal = models.DecimalField(max_digits=12, decimal_places=2, default=0)
	shipping_fee = models.DecimalField(max_digits=12, decimal_places=2, default=0)
	discount_total = models.DecimalField(max_digits=12, decimal_places=2, default=0)
	total = models.DecimalField(max_digits=12, decimal_places=2, default=0)
	shipping_address = models.CharField(max_length=255, blank=True)
	shipping_city = models.CharField(max_length=100, blank=True)
	shipping_state = models.CharField(max_length=100, blank=True)
	shipping_postal_code = models.CharField(max_length=20, blank=True)
	recipient_phone = models.CharField(max_length=30, blank=True)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		ordering = ["-created_at"]

	def __str__(self) -> str:
		return f"Order #{self.pk} - {self.user} - {self.status}"

	def recalc_totals(self):
		items = list(self.items.all())
		self.subtotal = sum((item.quantity * item.unit_price) for item in items) if items else 0
		self.total = max(self.subtotal + self.shipping_fee - self.discount_total, 0)
		self.save(update_fields=["subtotal", "total", "updated_at"])


class OrderItem(models.Model):
	order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
	variant = models.ForeignKey(ProductVariant, on_delete=models.PROTECT, related_name="order_items")
	product_name_snapshot = models.CharField(max_length=200)
	size_name_snapshot = models.CharField(max_length=50)
	unit_price = models.DecimalField(max_digits=10, decimal_places=2)
	quantity = models.PositiveIntegerField(default=1)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		unique_together = ("order", "variant")

	def __str__(self) -> str:
		return f"{self.product_name_snapshot} ({self.size_name_snapshot}) x{self.quantity}"
