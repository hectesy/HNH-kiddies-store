from django.db import models
from django.utils.text import slugify


class Category(models.Model):
	name = models.CharField(max_length=120, unique=True)
	slug = models.SlugField(max_length=140, unique=True, blank=True)
	icon = models.CharField(max_length=120, blank=True)

	class Meta:
		verbose_name_plural = "Categories"
		ordering = ["name"]

	def save(self, *args, **kwargs):
		if not self.slug:
			self.slug = slugify(self.name)
		super().save(*args, **kwargs)

	def __str__(self) -> str:
		return self.name


class Size(models.Model):
	name = models.CharField(max_length=50, unique=True)
	order_index = models.PositiveIntegerField(default=0)

	class Meta:
		ordering = ["order_index", "name"]

	def __str__(self) -> str:
		return self.name


class Product(models.Model):
	GENDER_CHOICES = [
		("boys", "Boys"),
		("girls", "Girls"),
		("unisex", "Unisex"),
	]
	name = models.CharField(max_length=200)
	slug = models.SlugField(max_length=220, unique=True, blank=True)
	description = models.TextField(blank=True)
	category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="products")
	gender = models.CharField(max_length=10, choices=GENDER_CHOICES, default="unisex")
	age_range = models.CharField(max_length=50, help_text="e.g., 0-2 yrs, 3-5 yrs")
	price = models.DecimalField(max_digits=10, decimal_places=2)
	discount_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
	is_active = models.BooleanField(default=True)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		ordering = ["-created_at"]
		indexes = [
			models.Index(fields=["slug"]),
			models.Index(fields=["name"]),
		]

	def save(self, *args, **kwargs):
		if not self.slug:
			self.slug = slugify(self.name)
		super().save(*args, **kwargs)

	def __str__(self) -> str:
		return self.name

	@property
	def effective_price(self):
		return self.discount_price if self.discount_price is not None else self.price


class ProductVariant(models.Model):
	product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="variants")
	size = models.ForeignKey(Size, on_delete=models.PROTECT, related_name="variants")
	stock = models.PositiveIntegerField(default=0)

	class Meta:
		unique_together = ("product", "size")
		ordering = ["product__name", "size__order_index"]

	def __str__(self) -> str:
		return f"{self.product.name} - {self.size.name}"


class ProductImage(models.Model):
	product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="images")
	image = models.ImageField(upload_to="products/")
	alt_text = models.CharField(max_length=200, blank=True)
	is_primary = models.BooleanField(default=False)
	order_index = models.PositiveIntegerField(default=0)

	class Meta:
		ordering = ["product", "order_index"]

	def __str__(self) -> str:
		return f"Image for {self.product.name}"
