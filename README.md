# StockSimulator

## 概要

S&P 10 Challengeは、100社の中から銘柄を選んで投資シミュレーションを行うWebアプリケーションです。銘柄をランダムに選ぶか、自分で選ぶかを選択でき、シミュレーター画面で保有銘柄や運用状況を確認できます。

フロントエンドはNext.js、バックエンドはFastAPIで構成されています。

## 起動方法

バックエンドとフロントエンドを、それぞれ別のターミナルで起動します。

バックエンド:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

フロントエンド:

```powershell
cd frontend
npm install
npm run dev
```

ブラウザーで `http://localhost:3000` を開きます。バックエンドのAPIドキュメントは `http://127.0.0.1:8000/docs` で確認できます。
