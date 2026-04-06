from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "Metaslim API"
    API_V1_STR: str = "/api/v1"
    
    # SECURITY WARNING: keep the secret key used in production secret!
    SECRET_KEY: str = "YOUR_SUPER_SECRET_KEY_HERE_CHANGE_IN_PRODUCTION"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 8  # 8 days
    ACCESS_TOKEN_COOKIE_NAME: str = "metaslim_access_token"
    COOKIE_SECURE: bool = False
    FRONTEND_URL: str = "http://localhost:3000"
    
    # DATABASE
    # E.g., postgresql://postgres:password@localhost/metaslim
    DATABASE_URL: str = "sqlite:///./metaslim.db" # Defaulting back to sqlite for ease of local testing unless postgres is required to be setup
    
    # Razorpay
    RAZORPAY_KEY_ID: str = ""
    RAZORPAY_KEY_SECRET: str = ""
    
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

settings = Settings()
