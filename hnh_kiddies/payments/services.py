import environ
from paystackapi.paystack import Paystack
from paystackapi.transaction import Transaction

from orders.models import Order

env = environ.Env()


def initialize_paystack_transaction(order: Order, email: str, amount_kobo: int):
	secret_key = env.str("PAYSTACK_SECRET_KEY", default="")
	if not secret_key:
		return {"ok": False, "error": "Missing Paystack secret key"}
	paystack = Paystack(secret_key)
	try:
		resp = Transaction.initialize(
			reference=f"HNH-{order.pk}-{order.user_id}",
			email=email,
			amount=amount_kobo,
			currency="NGN",
		)
		if resp.get("status") is True:
			return {"ok": True, "authorization_url": resp["data"]["authorization_url"], "reference": resp["data"]["reference"]}
		return {"ok": False, "error": resp.get("message", "Unknown error")}
	except Exception as exc:
		return {"ok": False, "error": str(exc)}