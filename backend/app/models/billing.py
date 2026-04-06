import uuid
import enum
from sqlalchemy import Column, String, Integer, ForeignKey, DateTime, Enum
from sqlalchemy.orm import relationship
from datetime import datetime

from app.db.session import Base

class SubscriptionStatus(str, enum.Enum):
    ACTIVE = "ACTIVE"
    CANCELLED = "CANCELLED"
    PAST_DUE = "PAST_DUE"
    PENDING = "PENDING"

class Subscription(Base):
    __tablename__ = "subscriptions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    patient_id = Column(String, ForeignKey("patient_profiles.id"))
    
    razorpay_subscription_id = Column(String, nullable=True)
    plan_name = Column(String)
    amount = Column(Integer) # In cents or paise
    
    status = Column(Enum(SubscriptionStatus), default=SubscriptionStatus.PENDING)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    next_billing_date = Column(DateTime, nullable=True)
    
    patient = relationship("PatientProfile")
