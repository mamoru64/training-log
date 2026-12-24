# 筋トレ予実（GitHub Pages + Google SSO）

Googleスプレッドシート「筋トレ予実管理 たたき台」の Training シートを読み書きする静的Webアプリ。
Google Identity Services でアクセストークンを取得し、Sheets API を直接呼び出す。

## セットアップ（初回のみ）

1. [Google Cloud Console](https://console.cloud.google.com/) でプロジェクトを作成（既存でも可）
2. 「APIとサービス」→「ライブラリ」で **Google Sheets API** を有効化
3. 「OAuth同意画面」を設定（外部、テストユーザーに自分のGmailを追加）
4. 「認証情報」→「OAuthクライアントID」→ ウェブアプリケーション
   - 承認済みJavaScript生成元: `https://mamoru64.github.io`
5. 発行されたクライアントIDをアプリ右上の「設定」に入力して保存

## 使い方

- Googleでログイン → 今日（または直近）のメニューが表示される
- ‹ › で日付移動。kg / reps / RPE を調整して ✓ を押すと実績（J〜L列）に保存
- ✓ をもう一度押すと実績をクリア
- スプレッドシートIDは設定で変更可能（既定値は予実管理シート）
