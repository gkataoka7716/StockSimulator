

import random
from typing import cast

from sqlalchemy.orm import Session

from app.const.companies import COMPANIES
from app.core.database import SessionLocal, engine
from app.models.models import (
	Base,
	Company,
	CompanyPerformance,
	StockPrice,
)
from app.schemas.home.schema import CompanyPerformanceResponse

PERFORMANCE_WEIGHTS = (10.0, 40.0, 35.0, 14.99, 0.01)
MIN_STOCK_PRICE = 1000
MAX_STOCK_PRICE = 100000


def get_companies_list() -> list[dict[str, int | str]]:
	"""
	企業100社の一覧を取得する関数
	"""
	return COMPANIES


def get_random_companies_ids(count: int = 10) -> list[int]:
	"""
	企業一覧から指定件数の企業IDをランダムに取得する関数
	"""
	if count <= 0:
		raise ValueError("取得件数は1以上にしてください")

	if count > len(COMPANIES):
		raise ValueError("企業数を超える件数は取得できません")

	random_companies = random.sample(COMPANIES, count)
	return [cast(int, company["id"]) for company in random_companies]


def create_performance_and_stock_prices(companies: list[int]) -> None:
	"""
	選択した企業IDの業績と株価を作成する関数
	"""
	_validate_company_ids(companies)

	Base.metadata.create_all(bind=engine)

	with SessionLocal() as session:
		try:
			_seed_companies(session)
			_create_performance(companies, session)
			_create_stock_prices(companies, session)
			session.commit()
		except Exception:
			session.rollback()
			raise


def get_performance_and_stock_prices(
	companies: list[int],
) -> list[CompanyPerformanceResponse]:
	"""
	選択した企業IDの業績と株価を取得する関数
	"""
	_validate_company_ids(companies)

	create_performance_and_stock_prices(companies)

	with SessionLocal() as session:
		performance_rows = (
			session.query(CompanyPerformance)
			.filter(CompanyPerformance.company_id.in_(companies))
			.all()
		)
		stock_price_rows = (
			session.query(StockPrice)
			.filter(StockPrice.company_id.in_(companies))
			.all()
		)

	performance_by_company_id = {
		row.company_id: row.performance
		for row in performance_rows
	}
	stock_price_by_company_id = {
		row.company_id: row.price
		for row in stock_price_rows
	}

	responses: list[CompanyPerformanceResponse] = []
	for company_id in companies:
		responses.append(
			CompanyPerformanceResponse(
				company_id=company_id,
				performance=performance_by_company_id[company_id],
				stock_price=stock_price_by_company_id[company_id],
			)
		)
	return responses


def _validate_company_ids(companies: list[int]) -> None:
	"""
	選択企業IDの件数、重複、存在を検証する関数
	"""
	if len(companies) == 0:
		raise ValueError("企業を1社以上選択してください")
	if len(companies) > len(COMPANIES):
		raise ValueError("企業数を超える件数は取得できません")
	if len(set(companies)) != len(companies):
		raise ValueError("企業IDが重複しています")

	valid_company_ids = {int(company["id"]) for company in COMPANIES}
	if any(company_id not in valid_company_ids for company_id in companies):
		raise ValueError("存在しない企業IDが含まれています")


def _seed_companies(session: Session) -> None:
	"""
	選択企業の保存に必要な企業マスタを登録する関数
	"""
	existing_company_ids = {
		company_id
		for (company_id,) in session.query(Company.id).filter(
			Company.id.in_([int(company["id"]) for company in COMPANIES])
		).all()
	}
	session.add_all(
		Company(
			id=int(company["id"]),
			name=str(company["name"]),
			industry=str(company["industry"]),
			subindustry=str(company["subindustry"]),
		)
		for company in COMPANIES
		if int(company["id"]) not in existing_company_ids
	)
	session.flush()

def _create_performance(companies: list[int], session: Session) -> None:
	"""
	選択した企業IDの業績と株価を作成する関数
	最近の業績 ◎: 1, ○: 2, △: 3, ×: 4, ★： 5
	割合：業績	出現割合
◎	10%
○	40%
△	35%
×	14.99%
★	0.01%

	"""
	for company_id in companies:
		performance_row = session.query(CompanyPerformance).filter(
			CompanyPerformance.company_id == company_id
		).first()
		if performance_row is None:
			performance = random.choices(
				(1, 2, 3, 4, 5),
				weights=PERFORMANCE_WEIGHTS,
				k=1,
			)[0]
			session.add(
				CompanyPerformance(
					company_id=company_id,
					performance=performance,
				)
			)

def _create_stock_prices(companies: list[int], session: Session) -> None:
	"""
	選択した企業IDの業績と株価を作成する関数
	範囲：1000円～100,000円
	"""
	for company_id in companies:
		stock_price_row = session.query(StockPrice).filter(
			StockPrice.company_id == company_id
		).first()
		if stock_price_row is None:
			stock_price = random.randint(MIN_STOCK_PRICE, MAX_STOCK_PRICE)
			session.add(
				StockPrice(
					company_id=company_id,
					price=stock_price,
				)
			)