from fastapi import APIRouter, Request

router = APIRouter()


@router.get("/DBOnline")
async def db_online(request: Request):

    try:

        pool = request.app.state.db_pool

        async with pool.acquire() as connection:

            result = await connection.fetchrow("""
                SELECT
                    current_database() AS database_name,
                    NOW() AS server_time
            """)

        return {
            "success": True,
            "message": "--------------------- Database connection successful! ---------------------",
            "data": {
                "database": result["database_name"],
                "server_time": result["server_time"].isoformat()
            }
        }

    except Exception as ex:

        print("--------------------- Database Connection Failed: ", ex)

        return {
            "success": False,
            "message": "--------------------- Database connection failed. ---------------------"
        }