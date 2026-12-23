# website — 拓殖大学電気自動車同好会 (TAKUDEN) 公式サイト

公式サイト（**https://takuden-formula.github.io/website/**）のコード置き場です。**GitHub Pages** で配信しています（無料・独自ドメインなし）。
2026-12-22 に Jimdo（takuden.jimdofree.com）から移りました。Jimdo のサイトは残してあり、ヘッダー編集（ホームページ全体）に入れた転送スクリプトで、開いた人を新しいサイトの同じページへ送ります。

**更新はこのリポジトリを編集して `git push` するだけ**（数分でサイトに反映）。

## ページの作り

- 各ページの `index.html` と `sitemap.xml`・`404.html` は **`python _build/build_pages.py` で作る**。手で直さない。ヘッダー・メニュー・フッター・ページ名・説明文・お問い合わせ欄・プライバシーポリシーは build_pages.py の中にある
- **見た目は `common/layout.css` にまとめる**。色は先頭の `:root`（チームカラー `#e0640f`、文字・ボタン用の濃いオレンジ `#b84a00`）
- 共通の動き（公式SNS の枠・スマホのメニュー・横に流れる写真・写真の拡大・お問い合わせフォーム）は `common/layout.js`。写真は `<a href="画像" data-cap="説明">` で囲むと拡大表示になる。フォームはサーバーを使わず、見た人のメールソフトを開く（mailto）
- ページの中身は各フォルダの JS（`about/about.js` など）が `#xxx-root` に描く。JS の中に CSS は書かない（`calendar/calendar.js` だけ例外）
- **JS・CSS を直したら `python _build/build_pages.py` を実行し、できた HTML も一緒に commit する**（`?v=` の番号が変わり、見る人のブラウザに古いファイルが残らない）
- 書き方の決まり：日本語の見出しだけにする（英語の小見出し・通し番号・斜体を付けない）、角丸カード・影・スクロールで出る演出を使わない、項目と内容は表にする、宣伝調の文を書かない
- 以前の画像は `assets/jimdo/` にある（`hero-01〜09.jpg` は今は使っていない）
- 見学申し込み：Google フォーム「見学申し込みフォーム（公式サイト用）」（サークルの Google アカウント）。回答が来るとサークルの Gmail に通知。URL は `joinus/joinus.js` の `FORM`・`jimdo-top/takuden.js` の `FORM`・`_build/build_pages.py`（お問い合わせ）の3か所
- Search Console（サークルの Google アカウント）：プロパティ `https://takuden-formula.github.io/website/`。確認タグは `assets/verify.txt`（build_pages.py がトップに入れる。消さない）。旧 `https://takuden.jimdofree.com/` のプロパティも残してある
- 各フォルダの `preview.html` はその部分だけの確認用（noindex・アクセス解析なし）

## よくある更新

| やること | 直すところ |
|------|------|
| お知らせを足す | `jimdo-top/takuden.js` の `NEWS` の先頭 |
| 今後の予定を直す | `jimdo-top/takuden.js` の `PLANS` |
| トップの流れる写真を替える | `takuden.js` の `SLIDES`。1枚目を替えたら `_build/build_pages.py` の `TOP_PHOTO` も同じにする |
| SNS のアカウントを変える | `common/layout.js` の `SNS`（トップ・部員募集・お問い合わせに出る。ページ下のリンクは `_build/build_pages.py`） |
| 写真を足す | `photos/` に置き、`gallery/gallery.js` の `NEW` の先頭（トップにも出すなら `takuden.js` の `PHOTOS`） |
| 報告書の新しい号 | `report/files/` に PDF と表紙、`report/report.js` の `REPORTS` の先頭、`takuden.js` の `LATEST_REPORT`、`sponsors.js` の見本リンク |
| 支援企業を足す | `sponsors/sponsors.js` の `SPONSORS` と `takuden.js` の `LOGOS`（50音順）、ロゴは `sponsors/logos/`。トップで流れる速さは `common/layout.css` の `.logos-track` の秒数（社数が増えたら長くする） |
| カレンダー | `calendar/calendar.js` の `WEEKLY`・`EVENTS` |

## 構成

| パス | 内容 |
|------|------|
| `jimdo-top/takuden.js` | **トップページ本体**。`#takuden-root` に描画 |
| `jimdo-top/preview.html` | トップページのローカル確認用 |
| `fsaej/fsaej.js` | **「学生フォーミュラとは」ページ本体**。`#fsaej-root` に描画 |
| `fsaej/preview.html` | FSAEJページのローカル確認用 |
| `joinus/joinus.js` | **「部員募集」ページ本体**。`#joinus-root` に描画 |
| `joinus/preview.html` | Join Usページのローカル確認用 |
| `contact/contact.js` | **「お問い合わせ」ページの SNS・メールの表**。`#contact-root` に描画 |
| `contact/preview.html` | Contactページのローカル確認用 |
| `report/report.js` | **「活動報告書」ページ本体**。`#report-root` に描画。号は `REPORTS` 配列 |
| `sponsors/sponsors.js` | **「支援企業」ページ本体**。`#sponsors-root` に描画。企業は `SPONSORS` 配列（50音順）、ロゴは `sponsors/logos/` |
| `history/history.js` | **「沿革」ページ本体**。`#history-root` に描画。出来事は `TIMELINE` 配列 |
| `about/about.js` | **「チーム紹介」ページ本体**。`#about-root` に描画。文面は `ABOUT` オブジェクト |
| `gallery/gallery.js` | **「活動写真」ページ本体**。`#gallery-root` に描画。新しい写真は `photos/` に置いて `NEW` に足す。年ごとの写真は `YEARS`（もと Jimdo に上げた画像。今は `assets/jimdo/`）。 |
| `calendar/calendar.js` | **活動カレンダー**（トップに表示。このファイルだけは表の CSS も中に持つ）。`#calendar-root` に描画。ホームの `takuden.js` が読み込む。定例活動は `WEEKLY`（休みは `skip`）、単発の予定は `EVENTS` に1件ずつ足す |
| `common/site.js` | **全ページ共通**（アクセス解析・検索エンジン向けの団体情報 JSON-LD）。build_pages.py が全ページの最後に入れる。GA4 の測定 ID は `GA_ID` に設定済み。localhost と preview.html では何も送らない |
| `viewer/` | **3Dビューアー**（今はどのページからもリンクしていない。2027 車両フレーム V4＋足回り、`frame-v4.glb` Draco 圧縮 約0.5MB） |
| `brand/` | **チームロゴ**（2026-10-16 制定）。`logo.png`（白地用）・`logo-white.png`（黒地用）・`mark*.png`（記号のみ）。元データは Teams `05_広報/ロゴ/チームロゴ.jpg` から背景を透過して作成。`jsae-logo.png` だけは自動車技術会のロゴ |
| `photos/` | トップ・活動写真・部員募集の写真（長辺1600px）。元は Teams `05_広報/写真/2026/`。顔が分かる写真・資料や画面の文字が読める写真は使わない。`fsaej2025-group.jpg` は例外（下の「自動車技術会の写真・ロゴ」） |
| `report/files/` | 報告書PDF `report-NN.pdf` と表紙サムネ `cover-NN.jpg`（1ページ目・幅640px） |

## 自動車技術会の写真・ロゴ

- 集合写真 `photos/fsaej2025-group.jpg` とロゴ `brand/jsae-logo.png` は自動車技術会のもの。「学生フォーミュラとは」のページで使う
- 大会ロゴと集合写真をチームのサイト・SNS で使うときは、[ロゴ等使用許諾申請](https://www.jsae.or.jp/enquete/logo/)が必要（[案内](https://www.jsae.or.jp/formula/past-result/)）。写真の年を替えるときも確認する
- 集合写真には「(C) 2025 自動車技術会」と必ず書く（[案内](https://www.jsae.or.jp/formula/press-media/2025photo/group_photo/)）。画像の右下の表記も切り落とさない
- 使用許諾：2026年大会の申請に対する自動車技術会の返信で、大会ロゴ・自技会のロゴ・2025年の集合写真を受け取り済み。使えるのは、出展・協賛しているイベントについてのホームページ・報告書・グッズ・プレゼン資料など（2026-12-23 に返信の文面で確認）
- ロゴは JSAE ロゴマニュアル（2021.05、Teams `05_広報/01_ロゴ/自技会ロゴ`）に従う。シンボルマークは単体使用が基本。幅15mm以上、周囲に高さの0.2倍以上の余白、変形・色変え・重ね置きをしない

## 3Dビューアーのモデルを差し替えるとき

部内の CAD アーカイブにある車両レイアウトの STEP から、`cascadio` で GLB にし、フレーム（FRAME_2027）・足回り・ホイールだけを取り出して色を付け、`gltf-transform weld → simplify --ratio 0.1 → draco` で軽くして `viewer/frame-v4.glb` を置き換える。
電池（TBC）・デンソーのモーター/インバータ・ドライバー人形は**公開しない**（提供元の CAD のため）。

## 更新の流れ

1. ファイルを直し、`python _build/build_pages.py` を実行
2. 手元で確認：このリポジトリの**1つ上のフォルダ**で `python -m http.server 8000` → http://localhost:8000/website/
3. `git commit` → `git push`（1〜数分で反映。古いままなら Ctrl+F5）
