from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class UserBase(BaseModel):
    phone: str
    full_name: str


class UserCreate(UserBase):
    password: str


class UserResponse(UserBase):
    is_active: bool
    is_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True


class ProductBase(BaseModel):
    name: str
    price: float
    description: str
    image: str
    prod_id: str


class ProductCreate(ProductBase):
    pass


class ProductResponse(ProductBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    created_by: Optional[str] = None

    class Config:
        from_attributes = True


class CartItemBase(BaseModel):
    product_id: int
    quantity: int


class CartItemResponse(CartItemBase):
    id: int
    user_phone: str

    class Config:
        from_attributes = True


class OrderItemBase(BaseModel):
    product_id: int
    quantity: int
    price: float


class OrderItemResponse(OrderItemBase):
    id: int
    order_id: int

    class Config:
        from_attributes = True


class OrderBase(BaseModel):
    shipping_address: str
    phone: str


class OrderCreate(OrderBase):
    pass


class OrderResponse(OrderBase):
    id: int
    user_phone: str
    total_price: float
    status: str
    order_date: datetime
    items: List[OrderItemResponse] = []

    class Config:
        from_attributes = True
