#!/usr/bin/env python3
"""
Production-ready entry point for the FastAPI backend.
Run with: python backend/run.py (from root directory)
"""
import os
import sys
from pathlib import Path

# Add the root directory to Python path so backend package can be found
root_dir = Path(__file__).parent.parent
sys.path.insert(0, str(root_dir))

import uvicorn

if __name__ == "__main__":
    # Load environment variables
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    reload = os.getenv("RELOAD", "False").lower() == "true"

    # Run the application
    uvicorn.run(
        "backend.app.main:app",
        host=host,
        port=port,
        reload=reload,
        log_level="info",
    )
