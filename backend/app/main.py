import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from starlette.middleware.sessions import SessionMiddleware

from .database import engine, Base
from .api import api_router
from . import models

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app
app = FastAPI(
    title="Sri Siddhi Vinayak Services Portal",
    description="E-commerce platform API",
    version="1.0.0",
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:5173,http://localhost:3000").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add session middleware
app.add_middleware(
    SessionMiddleware,
    secret_key=os.getenv("SESSION_SECRET", "sri-siddhi-vinayak-services-super-secure-session-secret"),
)

# Seed dummy products
def seed_products():
    from .database import SessionLocal
    db = SessionLocal()
    try:
        if db.query(models.Product).count() == 0:
            dummy_products = [
                {
                    "name": "Oppo F25 Pro 5G",
                    "price": 23999.0,
                    "description": "64MP Triple Camera, 67W SuperVOOC charging, sleek design, and vibrant AMOLED display.",
                    "image": "http://localhost:8000/static/media/products/oppo.png",
                    "prod_id": "OPPO-F25"
                },
                {
                    "name": "Realme 12 Pro+ 5G",
                    "price": 29999.0,
                    "description": "Periscope Portrait Camera, Snapdragon 7s Gen 2, luxury watch design.",
                    "image": "http://localhost:8000/static/media/products/realme.png",
                    "prod_id": "REALME-12"
                },
                {
                    "name": "OnePlus Nord CE 4 Lite",
                    "price": 19999.0,
                    "description": "50MP Sony LYT-600 Camera, 80W SUPERVOOC charge, 5110mAh Battery.",
                    "image": "http://localhost:8000/static/media/products/oneplus.png",
                    "prod_id": "ONEPLUS-CE4"
                },
                {
                    "name": "Nothing Phone (2a)",
                    "price": 23999.0,
                    "description": "Unique Glyph Interface, Dimensity 7200 Pro, dual 50MP rear cameras, clean Nothing OS.",
                    "image": "http://localhost:8000/static/media/products/nothing.png",
                    "prod_id": "NOTHING-2A"
                },
                {
                    "name": "Redmi 13C 5G",
                    "price": 10499.0,
                    "description": "MediaTek Dimensity 6100+, 90Hz Display, 50MP AI Dual Camera.",
                    "image": "http://localhost:8000/static/media/products/redmi.png",
                    "prod_id": "REDMI-13"
                },
                {
                    "name": "Vivo T3 5G",
                    "price": 19999.0,
                    "description": "Sony IMX882 OIS Camera, Dimensity 7200, 44W FlashCharge.",
                    "image": "http://localhost:8000/static/media/products/vivo.png",
                    "prod_id": "VIVO-T3"
                },
                {
                    "name": "Premium USB-C Fast Charger",
                    "price": 999.0,
                    "description": "25W PD Fast Charging adapter with C-to-C cable for high-speed charging.",
                    "image": "http://localhost:8000/static/media/products/logo.png",
                    "prod_id": "ACC-CHARGER"
                },
                {
                    "name": "Wireless Noise Cancelling Neckband",
                    "price": 1499.0,
                    "description": "High fidelity audio neckband with 24 hours battery life and active noise cancellation.",
                    "image": "http://localhost:8000/static/media/products/logo.png",
                    "prod_id": "ACC-NECKBAND"
                }
            ]
            for p in dummy_products:
                db.add(models.Product(**p))
            db.commit()
    finally:
        db.close()


# Seed products on startup
seed_products()


# Include API routes (must be before wildcard SPA route)
app.include_router(api_router)


# Mount static files if they exist
static_path = os.path.join(os.path.dirname(__file__), "..", "..", "static")
if os.path.exists(static_path):
    app.mount("/static", StaticFiles(directory=static_path), name="static")

# Mount frontend dist if it exists
dist_path = os.path.join(os.path.dirname(__file__), "..", "..", "frontend", "dist")
if os.path.exists(dist_path):
    app.mount("/assets", StaticFiles(directory=os.path.join(dist_path, "assets")), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        if full_path.startswith("api") or full_path.startswith("static") or full_path.startswith("docs") or full_path.startswith("openapi.json") or full_path.startswith("assets") or full_path.startswith("health"):
            from fastapi import HTTPException
            raise HTTPException(status_code=404, detail="Not found")
        index_file = os.path.join(dist_path, "index.html")
        if os.path.exists(index_file):
            return FileResponse(index_file)
        return {"message": "Frontend build not found"}


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Sri Siddhi Vinayak Services Portal API",
        "version": "1.0.0",
        "docs": "/docs"
    }


@app.get("/health")
async def health():
    """Health check endpoint"""
    return {"status": "ok"}
