from pydantic import BaseModel


class CompanyResponse(BaseModel):
    id: int
    name: str
    industry: str
    subindustry: str


class CompaniesResponse(BaseModel):
	"""
	企業一覧を取得するレスポンスモデル
	"""
	companies: list[CompanyResponse]


class RandomCompaniesResponse(BaseModel):
	"""
	ランダムに選択した企業IDのレスポンスモデル
	"""
	companies_id: list[int]