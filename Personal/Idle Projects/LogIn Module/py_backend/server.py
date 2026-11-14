
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


# Fetches env file from outside parent folder
BASE_DIR = Path(__file__).resolve().parent

load_dotenv(BASE_DIR.parent / "common" / ".env")


app = FastAPI()

PORT = int(os.getenv("BACKEND_PORT", 3000))


# Middleware - CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:5501",
        "http://127.0.0.1:5501",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Health Check API
@app.get("/IsOnline")
async def is_online():
    return {
        "success": True,
        "message": "Backend is running successfully!"
    }


# Start Server
if __name__ == "__main__":
    import uvicorn

    print(f"Backend running at http://localhost:{PORT}")

    uvicorn.run(app, host="localhost", port=PORT)
