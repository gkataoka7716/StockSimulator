from pydantic import BaseModel


class CompanyResponse(BaseModel):
    id: int
    name: str
    industry: str
    subindustry: str


class CompaniesResponse(BaseModel):
	"""
	企業100社の一覧を取得するレスポンスモデル
	"""
	companies: list[CompanyResponse]