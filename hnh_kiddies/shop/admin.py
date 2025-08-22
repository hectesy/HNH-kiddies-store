from django.contrib import admin
from .models import Category, Size, Product, ProductVariant, ProductImage


class ProductImageInline(admin.TabularInline):
	model = ProductImage
	extra = 1


class ProductVariantInline(admin.TabularInline):
	model = ProductVariant
	extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
	list_display = ("name", "category", "gender", "age_range", "price", "discount_price", "is_active")
	list_filter = ("category", "gender", "is_active")
	search_fields = ("name", "description")
	prepopulated_fields = {"slug": ("name",)}
	inlines = [ProductImageInline, ProductVariantInline]


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
	list_display = ("name", "slug")
	search_fields = ("name",)
	prepopulated_fields = {"slug": ("name",)}


@admin.register(Size)
class SizeAdmin(admin.ModelAdmin):
	list_display = ("name", "order_index")
	orderering = ("order_index",)


@admin.register(ProductVariant)
class ProductVariantAdmin(admin.ModelAdmin):
	list_display = ("product", "size", "stock")
	list_filter = ("size",)
	search_fields = ("product__name",)


@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
	list_display = ("product", "is_primary", "order_index")
	list_filter = ("is_primary",)
