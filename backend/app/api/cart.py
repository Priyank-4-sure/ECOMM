from fastapi import APIRouter, Depends, HTTPException, Form
from sqlalchemy.orm import Session
from ..database import get_db
from ..auth import get_current_user
from .. import models, schemas

router = APIRouter(prefix="/cart", tags=["cart"])


@router.get("/", response_model=list[dict])
def get_cart(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get user's cart"""
    cart_items = db.query(models.CartItem).filter(
        models.CartItem.user_phone == current_user.phone
    ).all()

    return [
        {
            "product": {
                "id": item.product.id,
                "name": item.product.name,
                "price": item.product.price,
                "description": item.product.description,
                "image": item.product.image,
                "prod_id": item.product.prod_id,
            },
            "quantity": item.quantity,
        }
        for item in cart_items
    ]


@router.post("/{product_id}")
def add_to_cart(
    product_id: int,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Add item to cart"""
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    cart_item = db.query(models.CartItem).filter(
        models.CartItem.user_phone == current_user.phone,
        models.CartItem.product_id == product_id,
    ).first()

    if cart_item:
        cart_item.quantity += 1
    else:
        cart_item = models.CartItem(
            user_phone=current_user.phone,
            product_id=product_id,
            quantity=1,
        )
        db.add(cart_item)

    db.commit()
    return {"message": "Item added to cart"}


@router.delete("/{product_id}")
def remove_from_cart(
    product_id: int,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Remove item from cart"""
    cart_item = db.query(models.CartItem).filter(
        models.CartItem.user_phone == current_user.phone,
        models.CartItem.product_id == product_id,
    ).first()

    if not cart_item:
        raise HTTPException(status_code=404, detail="Item not found in cart")

    db.delete(cart_item)
    db.commit()
    return {"message": "Item removed from cart"}


@router.put("/{product_id}")
def update_cart_item(
    product_id: int,
    quantity: int = Form(...),
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Update cart item quantity"""
    cart_item = db.query(models.CartItem).filter(
        models.CartItem.user_phone == current_user.phone,
        models.CartItem.product_id == product_id,
    ).first()

    if not cart_item:
        raise HTTPException(status_code=404, detail="Item not found in cart")

    if quantity <= 0:
        db.delete(cart_item)
    else:
        cart_item.quantity = quantity

    db.commit()
    return {"message": "Cart updated"}
