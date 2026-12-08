# StockSimulator

## 概要

S&P 10 Challengeは、100社の中から銘柄を選んで投資シミュレーションを行うWebアプリケーションです。銘柄をランダムに選ぶか、自分で選ぶかを選択でき、シミュレーター画面で保有銘柄や運用状況を確認できます。

フロントエンドはNext.js、バックエンドはFastAPIで構成されています。

ゲーム中はバックエンドがゲームごとに株価を更新し、WebSocket経由で配信します。株価履歴はDBに保存されるため、再接続後もグラフを復元できます。ゲーム開始から10分で株価更新を終了します。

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
