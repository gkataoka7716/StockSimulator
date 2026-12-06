

import random
from typing import cast

from app.const.companies import COMPANIES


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