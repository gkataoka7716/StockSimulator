from fastapi import APIRouter


router = APIRouter()


@router.get("/health", tags=["health"])
async def health_check() -> dict[str, str]:
    return {"status": "ok"}

# 企業100社の一覧取得
@router.get("/companies", tags=["companies"], response_model=companiesResponse)
async def get_companies():
    pass

