from pydantic import BaseModel, EmailStr


# =========================
# AUTH SCHEMAS
# =========================
# Used for user authentication (register / login)


# =========================
# REGISTER SCHEMA
# =========================
class RegisterSchema(BaseModel):
    # User registration payload
    name: str
    email: EmailStr
    password: str


# =========================
# LOGIN SCHEMA
# =========================
class LoginSchema(BaseModel):
    # User login payload
    email: EmailStr
    password: str