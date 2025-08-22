from django.urls import path
from .views import CurrentCartView, UpdateCartItemView, CheckoutView, OrderHistoryView

urlpatterns = [
	path('cart/', CurrentCartView.as_view(), name='cart-detail'),
	path('cart/item/<int:item_id>/', UpdateCartItemView.as_view(), name='cart-item-update'),
	path('checkout/', CheckoutView.as_view(), name='checkout'),
	path('history/', OrderHistoryView.as_view(), name='order-history'),
]