from fastapi import APIRouter, Depends, HTTPException, Form, UploadFile, File
from sqlalchemy.orm import Session
from typing import List, Optional
from ..database import get_db
from ..auth import get_current_admin_user
from .. import models, schemas

router = APIRouter(prefix="/admin/products", tags=["admin-products"])


@router.get("/", response_model=List[schemas.ProductResponse])
def list_products_admin(
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db),
    current_admin: models.User = Depends(get_current_admin_user),
):
    """Get all products (admin) with pagination"""
    products = db.query(models.Product).offset(skip).limit(limit).all()
    return products


@router.get("/{product_id}", response_model=schemas.ProductResponse)
def get_product_admin(
    product_id: int,
    db: Session = Depends(get_db),
    current_admin: models.User = Depends(get_current_admin_user),
):
    """Get a specific product (admin)"""
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product


@router.post("/", response_model=schemas.ProductResponse, status_code=201)
def create_product_admin(
    name: str = Form(...),
    price: float = Form(...),
    description: str = Form(...),
    image: str = Form(...),
    prod_id: str = Form(...),
    db: Session = Depends(get_db),
    current_admin: models.User = Depends(get_current_admin_user),
):
    """Create a new product (admin)"""
    # Check if prod_id already exists
    existing = db.query(models.Product).filter(models.Product.prod_id == prod_id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Product with this prod_id already exists")

    product = models.Product(
        name=name,
        price=price,
        description=description,
        image=image,
        prod_id=prod_id,
        created_by=current_admin.phone,
    )
    db.add(product)
    db.commit()
    db.refresh(product)
    return product


@router.put("/{product_id}", response_model=schemas.ProductResponse)
def update_product_admin(
    product_id: int,
    name: Optional[str] = Form(None),
    price: Optional[float] = Form(None),
    description: Optional[str] = Form(None),
    image: Optional[str] = Form(None),
    prod_id: Optional[str] = Form(None),
    db: Session = Depends(get_db),
    current_admin: models.User = Depends(get_current_admin_user),
):
    """Update a product (admin)"""
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    # Check prod_id uniqueness if being changed
    if prod_id is not None and prod_id != product.prod_id:
        existing = db.query(models.Product).filter(models.Product.prod_id == prod_id).first()
        if existing:
            raise HTTPException(status_code=400, detail="Product with this prod_id already exists")

    # Update fields if provided
    if name is not None:
        product.name = name
    if price is not None:
        product.price = price
    if description is not None:
        product.description = description
    if image is not None:
        product.image = image
    if prod_id is not None:
        product.prod_id = prod_id

    db.commit()
    db.refresh(product)
    return product


@router.delete("/{product_id}")
def delete_product_admin(
    product_id: int,
    db: Session = Depends(get_db),
    current_admin: models.User = Depends(get_current_admin_user),
):
    """Delete a product (admin)"""
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    db.delete(product)
    db.commit()
    return {"message": "Product deleted successfully"}