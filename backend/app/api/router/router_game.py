import asyncio

from fastapi import APIRouter, HTTPException, WebSocket, WebSocketDisconnect
from starlette.websockets import WebSocketState

from app.services.game_price_manager import game_price_manager
from app.services.game_service import get_game_price_history

router_game = APIRouter(prefix="/api/v0/games", tags=["games"])


@router_game.websocket("/{game_id}/ws")
async def game_price_updates(websocket: WebSocket, game_id: str) -> None:
    await websocket.accept()
    queue = game_price_manager.subscribe(game_id)
    try:
        history = get_game_price_history(game_id)
        if history is None:
            await websocket.close(code=1008, reason="Game not found")
            return

        await websocket.send_json(history)
        if history["status"] != "running":
            await websocket.send_json({"type": "ended"})
            return

        while True:
            queue_task = asyncio.create_task(queue.get())
            receive_task = asyncio.create_task(websocket.receive())
            done, pending = await asyncio.wait(
                (queue_task, receive_task),
                return_when=asyncio.FIRST_COMPLETED,
            )
            for task in pending:
                task.cancel()
            if pending:
                await asyncio.gather(*pending, return_exceptions=True)

            if receive_task in done:
                message = receive_task.result()
                if message["type"] == "websocket.disconnect":
                    break
                continue

            update = queue_task.result()
            await websocket.send_json(update)
            if update["type"] == "ended":
                break
    except WebSocketDisconnect:
        pass
    finally:
        game_price_manager.unsubscribe(game_id, queue)
        if websocket.client_state == WebSocketState.CONNECTED:
            await websocket.close()


@router_game.post("/{game_id}/end", status_code=204)
async def finish_game(game_id: str) -> None:
    try:
        await game_price_manager.end_game(game_id)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
