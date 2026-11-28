from fastapi import APIRouter, Depends, HTTPException, Form, Response
from sqlalchemy.orm import Session
from ..database import get_db
from ..auth import (
    get_current_user_optional,
    get_current_user,
    verify_password,
    get_password_hash,
    create_access_token,
)
from .. import models, schemas

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/signup")
def signup(
    response: Response,
    phone: str = Form(...),
    full_name: str = Form(...),
    password: str = Form(...),
    confirm_password: str = Form(...),
    db: Session = Depends(get_db),
):
    """Create a new user account"""
    if password != confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")

    existing_user = db.query(models.User).filter(models.User.phone == phone).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="User with this phone number already exists")

    new_user = models.User(
        phone=phone,
        full_name=full_name,
        hashed_password=get_password_hash(password),
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    token = create_access_token(data={"sub": phone})
    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        samesite="none",
        secure=True
    )
    return {"message": "User created successfully", "access_token": token}


@router.post("/login")
def login(
    response: Response,
    phone: str = Form(...),
    password: str = Form(...),
    db: Session = Depends(get_db),
):
    """Login with phone and password"""
    user = db.query(models.User).filter(models.User.phone == phone).first()
    if not user or not verify_password(password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid phone number or password")

    token = create_access_token(data={"sub": phone})
    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        samesite="none",
        secure=True
    )
    return {"message": "Login successful", "access_token": token}


@router.get("/logout")
def logout(response: Response):
    """Logout user"""
    response.delete_cookie("access_token", samesite="none", secure=True)
    return {"message": "Logout successful"}


@router.get("/me", response_model=schemas.UserResponse)
def get_current_user_info(current_user: models.User = Depends(get_current_user)):
    """Get current user info"""
    return current_user
