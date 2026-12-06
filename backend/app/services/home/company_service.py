

from app.const.companies import COMPANIES


def get_companies_list() -> list[dict[str, int | str]]:
	"""
	企業100社の一覧を取得する関数
	"""
	return COMPANIES