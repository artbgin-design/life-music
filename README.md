# Undiscovered Music Lab

大学ゼミのPBLとして、学生がまだ広く知られていない音楽を発見・推薦・紹介する試作サイトです。販売や本格的な配信ではなく、「学生による音楽推薦メディア＋小さな交流拠点」を目指します。

## 主なファイル

- `index.html`：トップ、注目楽曲、Student Picks、推薦導線
- `discover.html`：検索・絞り込み付きの楽曲一覧
- `track.html?id=...`：楽曲詳細
- `community.html` / `community-post.html?id=...`：静的な掲示板見本
- `about.html`：目的、推薦運用、掲載方針
- `js/site-config.js`：サイト名や各種URLの設定
- `data/tracks.csv`：実際に画面へ表示する楽曲データの正本
- `manage.html`：学生スタッフ用の更新支援画面
- `assets/audio` / `assets/images`：音源と画像

## ローカルで確認する

Windowsでは、エクスプローラーでプロジェクトフォルダーを開き、`サイトを開く.bat` をダブルクリックすると、確認用サーバーとブラウザが起動します。

CodexやVS Code内のファイルリンクをクリックすると、実行されず編集画面で開くことがあります。その場合は、Windowsエクスプローラーからダブルクリックしてください。終了するときは、起動時に開いた黒い画面を閉じます。

このフォルダーをターミナルで開き、簡易HTTPサーバーを起動します。

```powershell
python -m http.server 8000
```

ブラウザで `http://localhost:8000/` を開きます。`file://` だけで確認しないでください。

## GitHubリポジトリとPages

1. GitHubで空の新規リポジトリを作る（既存プロジェクトとは別にする）。
2. このフォルダーでGitを初期化し、ファイルをコミットして新規リポジトリへ送る。
3. GitHubの Settings → Pages で、公開ブランチとルートを選ぶ。
4. 発行されたURLで全ページを確認する。

CSS、JavaScript、画像、音源、詳細ページへのリンクは相対パスなので、`username.github.io/repository-name/` のようなサブディレクトリでも動作します。公開コードへWindowsの絶対パスを入れないでください。

## 内容を変更する

- サイト名、キャッチコピー、GoogleフォームURL、問い合わせ先、SNS、試験運用表示：`js/site-config.js`
- 楽曲情報：`data/tracks.csv`または更新支援画面
- 音源：`assets/audio`
- 画像：`assets/images`
- YouTube URL：対象データの `externalURL`

GoogleフォームURLは `formURL`、問い合わせ先は `contact` に設定します。問い合わせは `mailto:example@example.com` または案内ページURLを指定できます。サイト名は `siteName` の一か所だけを変更します。試験運用表示は `showTrialBanner` を `false` にすると非表示になります。

詳細ページは `track.html?id=track-001` の形式でデータを読み分けます。IDは重複させないでください。`publish = 1`だけを公開し、`homeOrder = 1～12`で「新しい一曲」（音源6曲＋YouTube 6曲）、`pickOrder = 1～3`でStudent Picksを管理します。音源パスまたは再生URLから紹介方式を自動判定します。

音源や画像が未配置でも画面は壊れません。音源は「音源準備中」、画像は共通プレースホルダーになります。
