from fastapi import APIRouter
from . import auth, products, cart, orders, admin

api_router = APIRouter(prefix="/api")

# Include all routers
api_router.include_router(auth.router)
api_router.include_router(products.router)
api_router.include_router(cart.router)
api_router.include_router(orders.router)
api_router.include_router(admin.router)

__all__ = ["api_router"]
