from fastapi import APIRouter

from app.api.routers import auth, assessment, billing

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(assessment.router, prefix="/assessment", tags=["assessment"])
api_router.include_router(billing.router, prefix="/billing", tags=["billing"])
# Example user router registration:
# api_router.include_router(users.router, prefix="/users", tags=["users"])
