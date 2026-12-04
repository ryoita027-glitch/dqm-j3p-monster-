# 公開・実機表示の状態

## 現在の実装
- PC / スマートフォン向けレスポンシブ表示
- モンスター名・図鑑番号の検索
- 系統・ランク・サイズの絞り込み
- カード選択で詳細ダイアログを表示
- 配合・特性・スキル・入手方法・出典の表示枠
- GitHub Actionsによるデータ検証
- GitHub Pagesへのデプロイworkflow

## 公開設定の残作業
このリポジトリではGitHub Pagesがまだ有効化されていません。Actionsの実行ログでは `configure-pages` が「Pages site not found / Resource not accessible by integration」で停止しました。ActionsのGITHUB_TOKENにはPagesサイトを新規作成する権限がないため、workflowだけでは初回有効化できません。

リポジトリ管理者が一度だけ次を設定してください。

1. GitHubリポジトリの Settings を開く
2. 左メニューの Pages を開く
3. Build and deployment の Source を **GitHub Actions** にする

その後、mainへのpushで `.github/workflows/deploy-pages.yml` が公開します。公開URLは通常 `https://ryoita027-glitch.github.io/dqm-j3p-monster-/` です。実際にActionsが成功し、URLへアクセスできるまでは公開済みとは扱いません。

## コンテンツ上の未完了
- `data/monsters.json` は現在0件。719種の名前・系統・ランク・サイズの照合が未完了。
- ゲーム内3Dモデルの撮影画像は0件。画像は実機キャプチャのみを採用し、生成画像・攻略サイトの画像で代用しない。
- 配合・特性・スキル・入手方法も未登録。別作品版や通常版の情報をProfessional版の確定情報として流用しない。

## 完成判定
公開サイトの表示、PC/スマートフォンでの操作、検索・絞り込み、詳細表示を実ブラウザで確認する。図鑑完成は719件の番号重複なし、全件の確認済み情報、全件のレビュー済みゲーム内3Dキャプチャを満たした場合のみとする。
