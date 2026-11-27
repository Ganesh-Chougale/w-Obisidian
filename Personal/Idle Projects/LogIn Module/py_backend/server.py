import os
import uvicorn
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware

# Import API Routers
from testings.be_online import router as backend_router
from testings.db_online import router as database_router
from database.connection import create_db_pool


# Load Environment Variables
BASE_DIR = Path(__file__).resolve().parent
PORT = int(os.getenv("BACKEND_PORT", 3000))

load_dotenv(BASE_DIR.parent / "common" / ".env")


# Initialize FastAPI
@asynccontextmanager
async def lifespan(app: FastAPI):

    # Create database connection pool
    app.state.db_pool = await create_db_pool()
    print("--------------------- Database connection pool created. ---------------------")

    yield

    # Close database connection pool
    await app.state.db_pool.close()
    print("--------------------- Database connection pool closed. ---------------------")

app = FastAPI(lifespan=lifespan)


# CORS Middleware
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


# Register API Routers
app.include_router(backend_router)
app.include_router(database_router)


# Start Server
if __name__ == "__main__":

    print(f"Backend running at http://localhost:{PORT}")

    uvicorn.run(
        app,
        host="localhost",
        port=PORT
    )
