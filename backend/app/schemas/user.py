from pydantic import BaseModel, EmailStr


# =========================
# USER REGISTRATION SCHEMA
# =========================
# Used when creating a new user account.

class RegisterSchema(BaseModel):
    name: str
    email: EmailStr
    password: str