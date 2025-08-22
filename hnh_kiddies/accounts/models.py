from django.conf import settings
from django.db import models

# Create your models here.


class Profile(models.Model):
	user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="profile")
	full_name = models.CharField(max_length=150, blank=True)
	phone = models.CharField(max_length=30, blank=True)
	default_address = models.CharField(max_length=255, blank=True)
	default_city = models.CharField(max_length=100, blank=True)
	default_state = models.CharField(max_length=100, blank=True)
	default_postal_code = models.CharField(max_length=20, blank=True)
	newsletter_opt_in = models.BooleanField(default=True)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	def __str__(self) -> str:
		return f"Profile for {self.user.username}"
