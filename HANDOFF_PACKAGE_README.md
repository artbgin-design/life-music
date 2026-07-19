# Undiscovered Music Lab 引き継ぎパッケージ

最終更新：2026年7月7日  
版番号：20260707c

このフォルダーは、学生音楽コミュニティ試作サイトを学生スタッフ側で引き継ぐための一式です。  
サイト本体、音源、画像、データCSV、ローカル確認用の起動ファイル、更新補助ファイルを含みます。

## 1. まず見るURL

ローカル確認用URL：

```text
http://127.0.0.1:8765/?v=20260707c
```

通常は、フォルダー内の `サイトを開く.bat` をダブルクリックすると、自動でローカルサーバーとブラウザが開きます。

## 2. 起動方法

1. ZIPを学生PCにダウンロードします。
2. ZIPを展開します。
3. 展開したフォルダーを開きます。
4. `サイトを開く.bat` をダブルクリックします。
5. ブラウザでサイトが開きます。

終了するときは、黒いサーバー画面が開いている場合、その画面で `Ctrl + C` を押して終了します。

## 3. 主なファイル

| 場所 | 役割 |
|---|---|
| `index.html` | ホーム画面 |
| `discover.html` | Discover。公開中の全曲一覧と絞り込み |
| `track.html` | Student Picks のミュージシャン特集ページ |
| `about.html` | プロジェクト説明・推薦方法 |
| `community.html` | コミュニティ見本ページ |
| `css/style.css` | 見た目の設定 |
| `js/` | サイトの動き |
| `data/tracks.csv` | 楽曲データ |
| `data/artists.csv` | ミュージシャン紹介文 |
| `assets/audio/` | 音源ファイル |
| `assets/images/` | 画像ファイル |
| `tools/build-tracks-data.ps1` | CSVをサイト用データへ反映する処理 |
| `serve-local.js` | ローカル確認用サーバー |
| `サイトを開く.bat` | ローカル確認用の起動ファイル |

## 4. 楽曲情報の更新

楽曲の追加・修正は、主に `data/tracks.csv` を編集します。

重要な列：

| 列名 | 意味 |
|---|---|
| `id` | 曲ごとの固有ID。重複不可 |
| `publish` | `1` なら公開、`0` または空欄なら非公開 |
| `homeOrder` | ホーム画面「新しい一曲を探す」に出す順番 |
| `pickOrder` | Student Picks に出す順番。1〜3を想定 |
| `artist` | ミュージシャン名 |
| `title` | 曲名 |
| `studentReview` | 曲ごとの紹介文 |
| `musicOrigin` | 邦楽／洋楽／インスト |
| `genre` | J-Pop、Rock、Ambient など |
| `vocalType` | 男性／女性／混声／インスト |
| `audioURL` | サイト内で再生する音源パス |
| `externalURL` | YouTubeなど外部URL |
| `coverImage` | 楽曲サムネイル画像のパス |

音源をサイト内で再生する曲は `audioURL` にパスを書きます。  
YouTube紹介曲は `audioURL` を空欄にし、`externalURL` にYouTube URLを書きます。

## 5. ミュージシャン紹介文の更新

Student Picks のミュージシャン紹介文は、`data/artists.csv` を編集します。

| 列名 | 意味 |
|---|---|
| `artist` | `tracks.csv` の `artist` と同じ名前にする |
| `featureTitle` | 特集ページの見出し |
| `homeIntro` | ホーム画面に出る短い紹介文 |
| `profileBody` | 特集ページに出る本文 |
| `profileImage` | ミュージシャン紹介画像のパス |

`artist` の表記が `tracks.csv` と一致していないと、紹介文が正しく表示されません。

## 6. CSVを編集した後に必要なこと

`tracks.csv` や `artists.csv` を変更した後は、`サイトを開く.bat` を起動し直してください。  
`tracks.csv` は起動時に自動で `js/tracks-data.js` へ反映されます。

表示が古いままの場合は、ブラウザを閉じてから、もう一度 `サイトを開く.bat` を実行してください。

## 7. GitHub Pagesへ移行する流れ

1. 学生用GitHubアカウントで新しいリポジトリを作成します。
2. このパッケージの中身をリポジトリへ入れます。
3. GitHub Pagesを有効にします。
4. 公開URLで、ページ表示・音源再生・YouTubeリンクを確認します。

注意：

- 公開してよい音源だけを `assets/audio/` に入れてください。
- YouTube紹介曲は音源を置かず、公式動画へのリンクにしてください。
- 個人情報、内部メモ、許諾前の資料はGitHubに入れないでください。
- 1ファイル100MB以上の音源はGitHubに置かないでください。

## 8. 現在の仕様

- Home：プロジェクト紹介、ランダム選曲、Student Picks、新しい一曲、YouTube紹介
- Discover：公開中の全曲一覧。邦楽／洋楽／インスト、男性／女性／混声で絞り込み
- Student Picks：3組のミュージシャンを特集
- YouTube曲：サイト内埋め込みではなく、YouTubeへ直接移動
- 音源再生：ページ内のプレイヤーで再生

## 9. 注意点

通常のHTMLページでは、ページを移動すると再生中の音源は停止します。  
ページを移動しても音楽を継続させるには、将来的に別プレイヤー画面や1ページアプリ化が必要です。

## 10. 困ったとき

まず確認すること：

- `サイトを開く.bat` を使っているか
- URLが `http://127.0.0.1:8765/?v=20260707c` になっているか
- `tracks.csv` の `id` が重複していないか
- `audioURL` のパス先に実際の音源があるか
- `artists.csv` の `artist` が `tracks.csv` と一致しているか

復旧や追加修正をCodexに依頼するときは、次のように伝えるとスムーズです。

```text
D:\Codex\2026-07-04\student-music-community の 20260707c 版を引き継いでください。
HANDOFF_PACKAGE_README.md と SESSION_HANDOFF.md を確認してから作業してください。
```
