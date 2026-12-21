# website — 拓殖大学電気自動車同好会 (TAKUDEN) 公式サイト

Jimdo（[takuden.jimdofree.com](https://takuden.jimdofree.com/)）で運用している公式サイトのコード置き場です。

**方式**: サイト本体のコードはこのリポジトリに置き、**GitHub Pages** で配信します。
Jimdoには小さな「ローダー」だけを貼り、そこからPagesの `takuden.js` を読み込みます。
→ **更新はこのリポジトリを編集して `git push` するだけ**（数分でサイトに反映。Jimdoは触らない）。

## 構成

| パス | 内容 |
|------|------|
| `jimdo-top/takuden.js` | **トップページ本体**（CSS＋HTML＋動作を全部内包）。`#takuden-root` に描画 |
| `jimdo-top/preview.html` | トップページのローカル確認用 |
| `fsaej/fsaej.js` | **「What's FSAEJ?」ページ本体**。`#fsaej-root` に描画 |
| `fsaej/preview.html` | FSAEJページのローカル確認用 |
| `joinus/joinus.js` | **「Join Us」ページ本体**。`#joinus-root` に描画 |
| `joinus/preview.html` | Join Usページのローカル確認用 |
| `contact/contact.js` | **「Contact」ページ本体（公式SNS）**。`#contact-root` に描画 |
| `contact/preview.html` | Contactページのローカル確認用 |
| `report/report.js` | **「Report」ページ本体（活動報告書の一覧）**。`#report-root` に描画。号は `REPORTS` 配列 |
| `sponsors/sponsors.js` | **「Sponsors」ページ本体**。`#sponsors-root` に描画。企業は `SPONSORS` 配列（50音順）、ロゴは `sponsors/logos/` |
| `history/history.js` | **「History」ページ本体（沿革）**。`#history-root` に描画。出来事は `TIMELINE` 配列 |
| `about/about.js` | **「About us」ページ本体**。`#about-root` に描画。文面は `ABOUT` オブジェクト |
| `gallery/gallery.js` | **「Gallery」ページ本体**。`#gallery-root` に描画。新しい写真は `photos/` に置いて `NEW` に足す。年ごとの写真は `YEARS`（Jimdo に上げた画像の URL）。Jimdo に直接置いた旧ギャラリーは消さずに、表示時に隠す |
| `calendar/calendar.js` | **活動カレンダー**（ホームの最新情報の下）。`#calendar-root` に描画。ホームの `takuden.js` が読み込む。定例活動は `WEEKLY`（休みは `skip`）、単発の予定は `EVENTS` に1件ずつ足す |
| `common/site.js` | **全ページ共通**（アクセス解析・検索エンジン向けの団体情報 JSON-LD）。各ページ本体 JS の先頭が読み込む。**解析を始めるときは `GA_ID`（GA4 の測定 ID）か `CF_TOKEN`（Cloudflare Web Analytics）を埋めて push するだけ**（Jimdo は触らない）。空のあいだ・localhost・Jimdo の編集中は何も送らない。反映は push から最大10分ほど（Pages のキャッシュ）。**GA4 を始めるときは Jimdo のプライバシーポリシーに「Google アナリティクスを使い Cookie で閲覧情報を Google に送る」旨の追記が必要**（GA の利用規約）。読み込みの1行は9つのページ本体 JS で共通なので、直すときは一括置換する |
| `viewer/` | トップ・About us に埋め込む **3Dビューアー**（2027 車両フレーム V4＋足回り、`frame-v4.glb` Draco 圧縮 約0.5MB） |
| `brand/` | **チームロゴ**（2026-10-16 制定）。`logo.png`（白地用）・`logo-white.png`（黒地用）・`mark*.png`（記号のみ）。元データは Teams `05_広報/ロゴ/チームロゴ.jpg` から背景を透過して作成 |
| `photos/` | トップの「写真で見る2026年」の写真（長辺1600px）。元は Teams `05_広報/写真/2026/`。顔が分かる写真・資料や画面の文字が読める写真は使わない |
| `report/files/` | 報告書PDF `report-NN.pdf` と表紙サムネ `cover-NN.jpg`（1ページ目・幅640px） |

## Jimdoに貼るコード（トップページのHTMLブロック）

これ**だけ**を貼る（一度貼れば以後は貼り替え不要）:

```html
<div id="takuden-root"></div>
<script>
(function(){var s=document.createElement('script');s.src='https://takuden-formula.github.io/website/jimdo-top/takuden.js?v='+Date.now();document.head.appendChild(s);})();
</script>
```

> `?v='+Date.now()` を付けることで、ブラウザキャッシュを毎回回避し**更新が常に即反映**される。
> （キャッシュを効かせたい運用に切り替えたくなったら、`?v=` を固定番号にして更新時だけ数字を上げる方式でもよい）

## Jimdoに貼るコード（What's FSAEJ? ページのHTMLブロック）

```html
<div id="fsaej-root"></div>
<script>
(function(){var s=document.createElement('script');s.src='https://takuden-formula.github.io/website/fsaej/fsaej.js?v='+Date.now();document.head.appendChild(s);})();
</script>
```

## Jimdoに貼るコード（Join Us ページのHTMLブロック）

```html
<div id="joinus-root"></div>
<script>
(function(){var s=document.createElement('script');s.src='https://takuden-formula.github.io/website/joinus/joinus.js?v='+Date.now();document.head.appendChild(s);})();
</script>
```

## Jimdoに貼るコード（Contact ページのHTMLブロック）

```html
<div id="contact-root"></div>
<script>
(function(){var s=document.createElement('script');s.src='https://takuden-formula.github.io/website/contact/contact.js?v='+Date.now();document.head.appendChild(s);})();
</script>
```

## Jimdoに貼るコード（Report ページのHTMLブロック）

```html
<div id="report-root"></div>
<script>
(function(){var s=document.createElement('script');s.src='https://takuden-formula.github.io/website/report/report.js?v='+Date.now();document.head.appendChild(s);})();
</script>
```

新しい号を載せるとき: `report/files/` に PDF と表紙サムネを置き、`report.js` の `REPORTS` 先頭に1件足して push。

## Jimdoに貼るコード（Sponsors / History / About us）

それぞれのページの HTML ブロックに、`<名前>` を `sponsors` / `history` / `about` に置き換えて貼る:

```html
<div id="<名前>-root"></div>
<script>
(function(){var s=document.createElement('script');s.src='https://takuden-formula.github.io/website/<名前>/<名前>.js?v='+Date.now();document.head.appendChild(s);})();
</script>
```

## Jimdoに貼るコード（Gallery ページの一番上の HTML ブロック）

```html
<div id="gallery-root"></div>
<script>
(function(){var s=document.createElement('script');s.src='https://takuden-formula.github.io/website/gallery/gallery.js?v='+Date.now();document.head.appendChild(s);})();
</script>
```

## 3Dビューアーのモデルを差し替えるとき

部内の CAD アーカイブにある車両レイアウトの STEP から、`cascadio` で GLB にし、フレーム（FRAME_2027）・足回り・ホイールだけを取り出して色を付け、`gltf-transform weld → simplify --ratio 0.1 → draco` で軽くして `viewer/frame-v4.glb` を置き換える。
電池（TBC）・デンソーのモーター/インバータ・ドライバー人形は**公開しない**（提供元の CAD のため）。

## 更新の流れ

1. `jimdo-top/takuden.js` を編集
2. `git commit` → `git push`
3. 1〜数分後、GitHub Pagesがビルドしサイトに自動反映（Jimdoの再貼り付けは不要）

> 反映されないときはブラウザのスーパーリロード（Ctrl+F5）でキャッシュを更新。

## ローカルで確認

```
cd jimdo-top
python -m http.server 8000
# → http://localhost:8000/preview.html
```

## メモ（設計上の要点）

- **Jimdoは静的な `<style>` を削除する**ため、CSSは `takuden.js` 内から動的注入している。詳細は個人メモ参照。
- Tailwind非依存の自己完結CSS（`#takuden-wrapper` スコープでJimdo側CSSに上書きされない）
- アクセント色はネオンオレンジ `#FF6B00`
- 画像はJimdoのCDN（`image.jimcdn.com`）を参照
- Instagramフィードは POWR ウィジェット（`powr.js`）を `takuden.js` から動的読み込み
