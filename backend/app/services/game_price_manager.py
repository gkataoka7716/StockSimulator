import asyncio
import random
import time
from collections import defaultdict

from app.core.database import SessionLocal
from app.models.models import Company, GameCompany
from app.services.game_service import (
    end_game as mark_game_ended,
)
from app.services.game_service import (
    get_game_price_history,
    update_game_stock_prices,
)

GAME_DURATION_SECONDS = 10 * 60
MIN_UPDATE_INTERVAL_SECONDS = 3
MAX_UPDATE_INTERVAL_SECONDS = 10
MIN_EVENT_INTERVAL_SECONDS = 15
MAX_EVENT_INTERVAL_SECONDS = 45
EVENT_DURATION_SECONDS = 30


class GamePriceManager:
    def __init__(self) -> None:
        self._tasks: dict[str, asyncio.Task[None]] = {}
        self._subscribers: dict[
            str,
            set[asyncio.Queue[dict[str, object]]],
        ] = defaultdict(set)
        self._next_event_elapsed: dict[str, int] = {}
        self._active_events: dict[
            str,
            list[dict[str, object]],
        ] = defaultdict(list)

    async def start_game(self, game_id: str) -> None:
        existing_task = self._tasks.get(game_id)
        if existing_task is not None and not existing_task.done():
            return

        history = get_game_price_history(game_id)
        if history is None:
            raise ValueError(f"Game {game_id} does not exist")
        if history["status"] != "running":
            raise ValueError(f"Game {game_id} is not running")

        self._next_event_elapsed[game_id] = random.randint(
            MIN_EVENT_INTERVAL_SECONDS,
            MAX_EVENT_INTERVAL_SECONDS,
        )
        self._active_events[game_id] = []
        self._tasks[game_id] = asyncio.create_task(self._run_game(game_id))

    async def end_game(self, game_id: str) -> None:
        mark_game_ended(game_id)
        task = self._tasks.pop(game_id, None)
        if task is not None and task is not asyncio.current_task():
            task.cancel()
            await asyncio.gather(task, return_exceptions=True)
        self._publish(game_id, {"type": "ended"})

    def subscribe(self, game_id: str) -> asyncio.Queue[dict[str, object]]:
        queue: asyncio.Queue[dict[str, object]] = asyncio.Queue()
        self._subscribers[game_id].add(queue)
        return queue

    def unsubscribe(
        self,
        game_id: str,
        queue: asyncio.Queue[dict[str, object]],
    ) -> None:
        game_subscribers = self._subscribers.get(game_id)
        if game_subscribers is None:
            return
        game_subscribers.discard(queue)
        if not game_subscribers:
            self._subscribers.pop(game_id, None)

    async def _run_game(self, game_id: str) -> None:
        started_at = time.monotonic()
        deadline = started_at + GAME_DURATION_SECONDS
        try:
            while True:
                remaining = deadline - time.monotonic()
                if remaining <= 0:
                    break

                interval = random.randint(
                    MIN_UPDATE_INTERVAL_SECONDS,
                    MAX_UPDATE_INTERVAL_SECONDS,
                )
                await asyncio.sleep(min(interval, remaining))
                elapsed = time.monotonic() - started_at
                if elapsed >= GAME_DURATION_SECONDS:
                    break

                elapsed_seconds = int(elapsed)
                active_events: list[dict[str, object]] = []
                for event in self._active_events[game_id]:
                    event_elapsed_seconds = int(event["elapsed_seconds"])
                    if (
                        elapsed_seconds
                        < event_elapsed_seconds + EVENT_DURATION_SECONDS
                    ):
                        active_events.append(event)
                self._active_events[game_id] = active_events

                market_event = None
                if elapsed_seconds >= self._next_event_elapsed.get(
                    game_id,
                    GAME_DURATION_SECONDS + 1,
                ):
                    market_event = self._generate_market_event(
                        game_id,
                        elapsed_seconds,
                    )
                    self._active_events[game_id] = active_events + [market_event]
                    self._next_event_elapsed[game_id] = elapsed_seconds + random.randint(
                        MIN_EVENT_INTERVAL_SECONDS,
                        MAX_EVENT_INTERVAL_SECONDS,
                    )
                    self._publish(game_id, market_event)

                message = update_game_stock_prices(
                    game_id,
                    elapsed_seconds,
                    market_event,
                    active_events,
                )
                if message is None:
                    return
                self._publish(game_id, message)

            mark_game_ended(game_id)
            self._publish(game_id, {"type": "ended"})
        finally:
            current_task = asyncio.current_task()
            if self._tasks.get(game_id) is current_task:
                self._tasks.pop(game_id, None)

    def _generate_market_event(
        self,
        game_id: str,
        elapsed_seconds: int,
    ) -> dict[str, object]:
        with SessionLocal() as session:
            company_rows = (
                session.query(Company)
                .join(GameCompany, GameCompany.company_id == Company.id)
                .filter(GameCompany.game_id == game_id)
                .all()
            )

        positive = random.choice((True, False))
        target_roll = random.random()
        if target_roll < 0.35:
            target_type = "company"
            target_company = random.choice(company_rows)
            target = target_company.name
            impact = random.uniform(0.07, 0.12)
        elif target_roll < 0.75:
            target_type = "industry"
            targets = sorted({company.industry for company in company_rows})
            target = random.choice(targets)
            impact = random.uniform(0.04, 0.08)
        else:
            target_type = "subindustry"
            targets = sorted({company.subindustry for company in company_rows})
            target = random.choice(targets)
            impact = random.uniform(0.025, 0.06)

        if not positive:
            impact *= -1

        if positive:
            headlines = {
                "company": f"{target}に好材料、株価への期待が広がる",
                "industry": f"{target}業界で追い風、投資家の買いが拡大",
                "subindustry": f"{target}分野で需要増、関連企業に注目",
            }
            category = "好材料"
        else:
            headlines = {
                "company": f"{target}で懸念材料、株価への下押し圧力",
                "industry": f"{target}業界に逆風、株価の軟調懸念",
                "subindustry": f"{target}分野で不安材料、関連株に警戒",
            }
            category = "懸念材料"

        message = {
            "type": "market_event",
            "elapsed_seconds": elapsed_seconds,
            "name": headlines[target_type],
            "target_type": target_type,
            "target": target,
            "impact": round(impact, 4),
            "duration_seconds": EVENT_DURATION_SECONDS,
            "category": category,
            "sentiment": "positive" if positive else "negative",
        }
        return message

    def _publish(self, game_id: str, message: dict[str, object]) -> None:
        for queue in self._subscribers.get(game_id, set()):
            queue.put_nowait(message)


game_price_manager = GamePriceManager()
