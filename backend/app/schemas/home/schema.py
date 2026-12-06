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


class CompanyPerformanceResponse(BaseModel):
	"""
	企業の業績と株価レスポンスモデル
	"""
	company_id: int
	performance: int
	stock_price: int


class CompaniesPerformanceResponse(BaseModel):
	"""
	選択企業の業績と株価一覧レスポンスモデル
	"""
	companies: list[CompanyPerformanceResponse]