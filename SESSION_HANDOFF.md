# 作業引き継ぎメモ

最終更新：2026年7月5日

## 現在の状態

- サイトの初期実装は完了。
- 作業場所は `D:\Codex\2026-07-04\student-music-community`。
- NOEL AFTER HOURSおよびCドライブの既存プロジェクトは参照・変更しない。
- ローカル表示は `サイトを開く.bat` をWindowsエクスプローラーから実行する。
- ローカルURLは `http://127.0.0.1:8000/`。
- GitHubリポジトリはまだ作成・接続していない。

## 実装済み

- Home、Discover、楽曲詳細、Community、投稿詳細、About
- 登録曲23件（公開9件、非公開14件）
- 検索、ジャンル・地域・紹介区分・タグ・Featured絞り込み
- 掲載期間付きStudent Picks
- 気分・声・場所から選ぶDiscovery Shuffle
- 自動生成カバー
- 学生スタッフ用更新支援画面 `manage.html`
- 静的なダミー掲示板
- 推薦フォーム導線
- 画像・音源・YouTube URL未設定時の代替表示
- スマートフォン対応
- GitHub Pages向け相対パス
- ランダム再生ボタン
- Excelでの日本語文字化け対策済みCSV

## 公開・非公開

- `data/tracks.csv` の `publish` 列で管理する。
- `1` は公開。
- `0` または空欄は非公開。
- 非公開曲は一覧、詳細、Student Picks、ランダム再生の対象外。
- CSVに対象IDがない場合のみ、`js/catalog.js` の `publish` が予備設定として使われる。

## ランダム再生

- `publish = 1` で実際に再生可能な曲だけが対象。
- 提供MP3はサイト内で再生する。
- YouTube紹介曲は公式URLが設定済みの場合、公式ページを新しいタブで開く。
- 提供音源9件はローカル再生確認済み。
- YouTube埋め込み機能は実装済みだが、公式URLが未提供のため実動画は未確認。

## 2026年7月5日のデータ構造

- 楽曲情報の正本は `data/tracks.csv`。
- 旧 `js/catalog.js` は画面から読み込まない。
- `publish = 1`：公開。
- `homeOrder = 1～12`：ホームの「新しい一曲」に表示。空欄ならDiscoverのみ。
- `pickOrder = 1～3`：Student Picksに表示。ホーム全体では計15件（3＋12）。
- `pickOrder = 1～3`：Student Picks。空欄なら通常曲。
- `pickStart`、`pickEnd`：特集期間。
- Vibesは元気、切ない、Cool、BGM・集中、Relax・眠る前に。
- Student Picksは音源フォルダーではなくデータで管理する。
- `sourceType`は廃止し、audioURLとexternalURLから自動判定する。
- IDは`track-001`からの通し番号。

## 復元

- ローカルGit初期化は空の`.git`が読み取り専用のため実施できなかった。
- 変更前ZIPは `_local_recovery/before-second-iteration-2026-07-05.zip`。
- `_local_recovery`はGitHubへ公開しない。

## 次回必要なもの

1. 正式なMP3音源
2. 正式な正方形画像
3. 曲名、ミュージシャン名、地域、ジャンル
4. 学生の短い見出し文と詳しい紹介文
5. 公式YouTube、公式サイト、公式SNS URL
6. GoogleフォームURL
7. 問い合わせ先
8. 正式なサイト名
9. 新しいGitHubアカウント／リポジトリ

## 次回の推奨作業順

1. 提供された音源と画像を `assets/audio`、`assets/images` に配置する。
2. `js/catalog.js` と `data/tracks.csv` を正式情報へ更新する。
3. ローカルで各曲の再生、公開・非公開、ランダム再生を確認する。
4. 360px、390px、430pxのスマートフォン表示を再確認する。
5. Googleフォームと問い合わせ先を `js/site-config.js` に設定する。
6. 新しいGitHubリポジトリを作成し、GitHub Pagesへ公開する。

## GitHubへ音源を置く場合

- 少数の公開許可済みMP3であれば、通常のGitHubリポジトリへ含める方針。
- 1ファイル100MB未満にする。
- Git LFSはGitHub Pagesの配信には使用しない。
- 非公開音源、許諾資料、個人情報、内部連絡先はGitHubへ入れない。
- 許諾資料などは大学の共有Googleドライブで管理する。

## 重要なファイル

- `js/site-config.js`：サイト名、フォームURL、問い合わせ先
- `js/catalog.js`：画面表示用の楽曲情報
- `data/tracks.csv`：公開フラグと楽曲管理表
- `assets/audio`：公開音源
- `assets/images`：公開画像
- `MAINTENANCE.md`：更新手順
- `PROJECT_RULES.md`：今後の作業ルール

## 次回Codexへの依頼例

「`SESSION_HANDOFF.md`を読み、学生音楽コミュニティサイトの続きを進めてください。今回提供する音源と画像を反映し、再生、公開フラグ、ランダム再生を確認してください。」
# 2026年7月6日 作業終了時点

- 最新確認URL：`http://127.0.0.1:8765/?v=20260706d`
- `tracks.csv`の修正済み紹介文とYouTube URLを`js/tracks-data.js`へ反映済み
- 登録37件、公開36件、ホーム12件、Student Picks 3件、YouTubeリンク14件
- ホームはサイト内音源6曲とYouTube 6曲を分けて表示
- YouTubeは埋め込みを使わず、緑の「YouTubeで開く」から登録動画へ直接移動
- YouTube欄は画像なしの簡潔なカード表示
- ランダム入口は「邦楽・洋楽・YouTube」。邦楽・洋楽は一巡まで重複なし
- Student Picksは3件。特集ページの関連曲は同じミュージシャンだけを表示
- 次回はこの状態から確認・調整を継続する

# 2026年7月7日 作業終了時点（最新版）

## 復元基準

- 最新版番号：`20260707a`
- 最新確認URL：`http://127.0.0.1:8765/?v=20260707a`
- 復元用ファイル：`snapshots/student-music-community-20260707a.zip`
- 復元用ファイルには、HTML、CSS、JavaScript、tracks.csv、起動ファイル、更新ツール、説明書を収録。
- MP3と画像は容量が大きいため復元用ファイルには重複保存せず、現在の `assets` フォルダーをそのまま使用する。
- 以前の状態へ戻す必要が生じた場合も、CドライブやNOEL AFTER HOURSは参照せず、このDドライブ内だけで作業する。

## 現在のデータ

- 登録曲：54曲
- ID：54件すべて固有。重複なし
- 公開曲：54曲
- Student Picks：3組（YUTO、Noel、Omega5）
- ホーム「新しい一曲を探す」：15曲
  - サイト内音源：6曲
  - YouTube：9曲
- CSVに記載された音源ファイル：すべて実在確認済み
- CSVに記載された画像ファイル：リンク切れなし
- Vocaloid関連を含む追加音源を反映済み

## 2026年7月7日の主な変更

- CSVの重複ID修正を確認し、最新版を `js/tracks-data.js` に反映。
- 追加された楽曲を含め、全54曲をサイトへ反映。
- Noel関連3曲の音源フォルダー指定を、実際のファイル位置に合わせて修正。
- Student Picksの紹介画像を新しい画像へ変更。
  - `assets/images/pickup-image/YUTO-main01.png`
  - `assets/images/pickup-image/Noel-image1.png`
  - `assets/images/pickup-image/Omega5-image01.png`
- Student Picksはミュージシャン名、紹介画像、同一ミュージシャンのランダム再生、特集ページへのリンクを表示。
- 特集ページにはミュージシャン紹介欄を設置。同じミュージシャンの曲だけを関連曲として表示。
- YouTubeはサイト内埋め込みを使わず、「YouTubeで開く」から登録動画へ直接移動。
- 「知らない音に出会う」は邦楽・洋楽・YouTubeの3入口。邦楽・洋楽はサイト内音源から選曲。
- ブラウザーの古いデータを避けるため、表示版番号を `20260707a` に更新。

## 次回の開始方法

1. `サイトを開く.bat` をダブルクリックする。
2. `http://127.0.0.1:8765/?v=20260707a` が表示されていることを確認する。
3. Codexには「SESSION_HANDOFF.mdを読み、20260707aの続きから進めてください」と伝える。

## 次回確認するとよい点

- 新しい3枚のStudent Picks画像が意図どおりトリミングされているか。
- 追加曲が「全曲から探す」に表示され、各音源が再生できるか。
- Student Picksのランダム再生と特集ページの関連曲が、同じミュージシャンだけになっているか。
- スマートフォン幅でカードや文字が崩れていないか。

## 2026年7月7日 午前の更新

- 最新版番号：`20260707b`
- 最新確認URL：`http://127.0.0.1:8765/?v=20260707b`
- ミュージシャン単位の紹介文を管理するため、`data/artists.csv` を追加。
  - `artist`：tracks.csvのミュージシャン名と一致させる。
  - `featureTitle`：特集ページの見出し。
  - `homeIntro`：ホーム画面「学生が応援する音楽」に出す短い紹介文。
  - `profileBody`：特集ページ「○○について」に出す本文。
  - `profileImage`：ミュージシャン紹介画像のパス。
- ホーム画面と特集ページは、曲ごとの `studentReview` ではなく、`artists.csv` の紹介文を優先表示するように変更。
- メニューの「全曲から探す」を `Discover` に統一。
- `discover.html` は入力検索ではなく、ボタン式の絞り込みに変更。
  - ジャンル：邦楽／洋楽／インスト
  - ボーカル：男性／女性／混声
- `tracks.csv` の修正内容を `js/tracks-data.js` に反映済み。
- 検証済み：
  - 登録曲：54曲
  - ID重複なし
  - 音源パス切れなし
  - `data/artists.csv` の画像パス切れなし
- 主要JavaScriptの構文チェック通過

## 2026年7月7日 午前の追加修正

- 最新版番号：`20260707c`
- 最新確認URL：`http://127.0.0.1:8765/?v=20260707c`
- `data/artists.csv` をExcelで開いても文字化けしにくい UTF-8 BOM付きCSVとして再保存。
- Artist Feature下に出ていた `#元気` などのタグ表示を削除。
- 注意：通常のHTMLページ移動では、ブラウザ仕様上、再生中の音源はページ遷移時に停止する。ページ移動後も音を継続するには、サイト全体を1ページアプリ化するか、別ウィンドウ型の常駐プレイヤーを作る必要がある。

## 2026年7月7日 引き継ぎパッケージ作成

- 学生Googleドライブへ渡すための一式ZIPを作成。
- ZIP名：`student-music-community-handoff-20260707c-20260707-163136.zip`
- ZIPには、サイト本体、音源、画像、CSV、JavaScript、CSS、ローカル起動ファイル、手順書を含む。
- `.git`、`.agents`、`snapshots`、`_local_recovery` は含めていない。
- パッケージ説明書：`HANDOFF_PACKAGE_README.md`
- ZIP検証済み：
  - `index.html`
  - `data/tracks.csv`
  - `data/artists.csv`
  - `js/tracks-data.js`
  - `assets/audio`
  - `assets/images`
  - `HANDOFF_PACKAGE_README.md`
  - `サイトを開く.bat`
- SHA256：`DBBA624CF23622385E90237CDBBCB4F733D0899FAF97B92D31474CE8859D4EE9`
