from datetime import datetime

from pydantic import BaseModel


class CompanyResponse(BaseModel):
    id: int
    name: str
    industry: str
    subindustry: str


class CompaniesResponse(BaseModel):
    companies: list[CompanyResponse]


class RandomCompaniesResponse(BaseModel):
    companies_id: list[int]


class CompanyPerformanceResponse(BaseModel):
    company_id: int
    performance: int
    stock_price: int


class CompaniesPerformanceResponse(BaseModel):
    companies: list[CompanyPerformanceResponse]


class GameStartResponse(BaseModel):
    game_id: str
    started_at: datetime
    duration_seconds: int