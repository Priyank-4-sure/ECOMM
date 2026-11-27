from fastapi import APIRouter, Depends, HTTPException, Form
from sqlalchemy.orm import Session
from ..database import get_db
from ..auth import get_current_user
from .. import models, schemas

router = APIRouter(prefix="/orders", tags=["orders"])


@router.post("/", response_model=dict)
def create_order(
    address: str = Form(...),
    phone: str = Form(...),
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Create a new order from cart"""
    cart_items = db.query(models.CartItem).filter(
        models.CartItem.user_phone == current_user.phone
    ).all()

    if not cart_items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    total_price = sum(item.product.price * item.quantity for item in cart_items)

    new_order = models.Order(
        user_phone=current_user.phone,
        shipping_address=address,
        phone=phone,
        total_price=total_price,
        status="Paid",
    )
    db.add(new_order)
    db.flush()

    for item in cart_items:
        order_item = models.OrderItem(
            order_id=new_order.id,
            product_id=item.product_id,
            quantity=item.quantity,
            price=item.product.price,
        )
        db.add(order_item)
        db.delete(item)

    db.commit()
    db.refresh(new_order)

    return {
        "order_id": new_order.id,
        "total_price": new_order.total_price,
        "status": new_order.status,
    }


@router.get("/", response_model=list[schemas.OrderResponse])
def get_user_orders(
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get all orders for current user"""
    orders = db.query(models.Order).filter(
        models.Order.user_phone == current_user.phone
    ).all()
    return orders


@router.get("/{order_id}", response_model=schemas.OrderResponse)
def get_order(
    order_id: int,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get a specific order"""
    order = db.query(models.Order).filter(
        models.Order.id == order_id,
        models.Order.user_phone == current_user.phone,
    ).first()

    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    return order
