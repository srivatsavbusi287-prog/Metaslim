from fastapi import APIRouter, Request
from typing import Any

router = APIRouter()

@router.post("/subscribe")
def create_subscription(plan_id: str) -> Any:
    """
    Create a Razorpay subscription intent.
    """
    # 1. Look up plan in config
    # 2. Call razorpay API to create subscription
    # 3. Store pending subscription in DB
    return {
        "subscription_id": "sub_mocked_4567",
        "key": "rzp_test_mockedkey",
        "amount": 29900 # example 299.00 INR in paise
    }

@router.post("/webhook")
def razorpay_webhook(request: Request) -> Any:
    """
    Handle Razorpay webhooks (e.g., subscription.charged, payment.failed)
    """
    # 1. Verify webhook signature
    # 2. Update subscription status in DB
    # 3. Trigger patient notifications or pharmacy fulfillment
    return {"status": "ok"}
