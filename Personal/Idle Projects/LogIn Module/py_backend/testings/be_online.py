
from fastapi import APIRouter

router = APIRouter()


@router.get("/IsOnline")
async def is_online():

    return {
        "success": True,
        "message": "Backend is running successfully!"
    }
