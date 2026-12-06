# Stock Simulator Backend

A basic FastAPI backend.

## Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

## Run

```powershell
python -m uvicorn app.main:app --reload
```

API documentation is available at `http://127.0.0.1:8000/docs`.

## Test

```powershell
python -m pytest
```