from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
	model = OrderItem
	extra = 0
	readonly_fields = ("product_name_snapshot", "size_name_snapshot", "unit_price")


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
	list_display = ("id", "user", "status", "total", "reference", "created_at")
	list_filter = ("status",)
	search_fields = ("reference", "user__username")
	inlines = [OrderItemInline]
