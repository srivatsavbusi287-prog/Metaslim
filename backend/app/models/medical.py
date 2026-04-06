import uuid
import enum
from sqlalchemy import Column, String, Integer, Float, ForeignKey, DateTime, Enum, Text, JSON
from sqlalchemy.orm import relationship
from datetime import datetime

from app.db.session import Base

class AssessmentStatus(str, enum.Enum):
    PENDING = "PENDING"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"

class PatientProfile(Base):
    __tablename__ = "patient_profiles"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"), unique=True)
    full_name = Column(String)
    dob = Column(DateTime, nullable=True) # Date of birth
    gender = Column(String, nullable=True)
    
    current_weight_kg = Column(Float, nullable=True)
    target_weight_kg = Column(Float, nullable=True)
    height_cm = Column(Float, nullable=True)
    bmi = Column(Float, nullable=True)
    
    shipping_address = Column(JSON, nullable=True)
    
    user = relationship("User", backref="patient_profile")
    assessments = relationship("MedicalAssessment", back_populates="patient")

class MedicalAssessment(Base):
    __tablename__ = "medical_assessments"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    patient_id = Column(String, ForeignKey("patient_profiles.id"))
    doctor_id = Column(String, ForeignKey("users.id"), nullable=True)
    
    status = Column(Enum(AssessmentStatus), default=AssessmentStatus.PENDING)
    questionnaire_data = Column(JSON) # JSON dump of the intake form answers
    doctor_notes = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    reviewed_at = Column(DateTime, nullable=True)
    
    patient = relationship("PatientProfile", back_populates="assessments")
    doctor = relationship("User")
    prescriptions = relationship("Prescription", back_populates="assessment")

class Prescription(Base):
    __tablename__ = "prescriptions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    assessment_id = Column(String, ForeignKey("medical_assessments.id"))
    medication_name = Column(String)
    dosage = Column(String)
    instructions = Column(Text, nullable=True)
    
    issued_at = Column(DateTime, default=datetime.utcnow)
    valid_until = Column(DateTime)
    
    assessment = relationship("MedicalAssessment", back_populates="prescriptions")
