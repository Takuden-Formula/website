"""公開ページ（index.html など）を作るスクリプト。

ヘッダー・メニュー・フッターは全ページ同じなので、ここで1か所にまとめて書き、
各ページの index.html を作り直す。ページの中身（各ページの JS）は今までどおり
about/about.js などを直す。

使い方（リポジトリの一番上で）:  python _build/build_pages.py
"""
import hashlib
import re
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://takuden-formula.github.io/website/"
SITE_NAME = "Takuden Formula：拓殖大学電気自動車同好会"
MAIL = "takushokudaidennkijidousha@gmail.com"
DEFAULT_DESC = "拓殖大学電気自動車同好会です。Takuden Formulaとして学生フォーミュラへの参戦を目指しています！"
TOP_PHOTO = "photos/daily-frame2.jpg"  # トップの大きな写真（jimdo-top/takuden.js と同じもの）
VERIFY = "assets/verify.txt"  # Search Console の確認タグ（1行）。無ければ入れない

# メニュー。(表示名, パス)
NAV = [
    ("チーム紹介", "what-s-fsaej/about-us/"),
    ("学生フォーミュラとは", "what-s-fsaej/"),
    ("沿革", "what-s-fsaej/history/"),
    ("活動写真", "gallery/"),
    ("活動報告書", "report/"),
    ("支援企業", "sponsors/"),
    ("部員募集", "join-us/"),
    ("お問い合わせ", "contact/"),
]


def root_js(name, js):
    return f'<div id="{name}-root"></div>\n<script src="{{R}}{js}"></script>'


PAGES = [
    dict(path="", title="Takuden Formula", desc=DEFAULT_DESC, top=True,
         body=root_js("takuden", "jimdo-top/takuden.js").replace('-root"', '-root" data-calendar="{R}calendar/calendar.js"')),
    dict(path="what-s-fsaej/", title="学生フォーミュラとは",
         desc="学生フォーミュラ（全日本学生フォーミュラ大会）とはどんな大会か、拓殖大学電気自動車同好会（Takuden Formula）が紹介します。",
         body=root_js("fsaej", "fsaej/fsaej.js")),
    dict(path="what-s-fsaej/about-us/", title="チーム紹介",
         desc="拓殖大学電気自動車同好会（Takuden Formula）について。チームの紹介と活動内容。",
         body=root_js("about", "about/about.js")),
    dict(path="what-s-fsaej/history/", title="沿革",
         desc="拓殖大学電気自動車同好会（Takuden Formula）のあゆみ。",
         body=root_js("history", "history/history.js")),
    dict(path="gallery/", title="活動写真",
         desc="拓殖大学電気自動車同好会（Takuden Formula）の活動写真。",
         body=root_js("gallery", "gallery/gallery.js")),
    dict(path="join-us/", title="部員募集・見学",
         desc="拓殖大学電気自動車同好会（Takuden Formula）の部員募集・見学のご案内。",
         body=root_js("joinus", "joinus/joinus.js")),
    dict(path="report/", title="活動報告書",
         desc="拓殖大学電気自動車同好会（Takuden Formula）の活動報告書。",
         body=root_js("report", "report/report.js")),
    dict(path="sponsors/", title="支援企業・スポンサー募集",
         desc="拓殖大学電気自動車同好会（Takuden Formula）をご支援いただいているスポンサーの皆さま。",
         body=root_js("sponsors", "sponsors/sponsors.js")),
    dict(path="contact/", title="お問い合わせ",
         desc="拓殖大学電気自動車同好会（Takuden Formula）へのお問い合わせ。SNS・メール・アクセス。",
         body=f'''<div class="wrap">
<div class="page-head">
  <h1>お問い合わせ</h1>
  <p class="lead">見学・入部のご相談、取材やご支援のお問い合わせは、SNS・メール・下のフォームのどれからでもお送りください。見学は<a href="https://docs.google.com/forms/d/e/1FAIpQLSfQ1dg9RDwfw07W-tmxG_C-pPUy0jQPn0fGZfoN76AAF-VtQQ/viewform" target="_blank" rel="noopener">見学申し込みフォーム</a>からも申し込めます。</p>
</div>
<section>
  <h2>メール・公式SNS</h2>
  {root_js("contact", "contact/contact.js")}
</section>
<section>
  <h2>フォーム</h2>
  <form class="form" data-to="{MAIL}">
    <label>ご氏名（必須）<input name="name" required maxlength="100" autocomplete="name"></label>
    <label>メールアドレス（必須）<input name="email" type="email" required maxlength="200" autocomplete="email"></label>
    <label>お問い合わせ内容（必須）<textarea name="message" required></textarea></label>
    <p class="note">「メールを作成する」を押すと、お使いのメールソフトに入力内容が入った新しいメールが開きます。そのまま送信してください。
      メールソフトが開かないときは <a href="mailto:{MAIL}">{MAIL.replace("@", "@<wbr>")}</a> へ直接お送りください。
      いただいた個人情報は、お問い合わせへの回答にのみ使います（<a href="{{R}}privacy/">プライバシーポリシー</a>）。</p>
    <button class="btn btn-main" type="submit">メールを作成する</button>
    <p class="note sent" role="status" hidden></p>
  </form>
</section>
<section>
  <h2>アクセス</h2>
  <p class="intro">拓殖大学 八王子国際キャンパス<br>〒193-0944 東京都八王子市館町815-1</p>
  <iframe class="map" title="拓殖大学 八王子国際キャンパスの地図" loading="lazy"
    src="https://maps.google.com/maps?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%85%AB%E7%8E%8B%E5%AD%90%E5%B8%82%E9%A4%A8%E7%94%BA815-1&amp;z=15&amp;output=embed"
    referrerpolicy="no-referrer-when-downgrade"></iframe>
</section>
</div>'''),
    dict(path="privacy/", title="プライバシーポリシー",
         desc="拓殖大学電気自動車同好会（Takuden Formula）ホームページのプライバシーポリシー。",
         body=f'''<div class="wrap">
<div class="page-head"><h1>プライバシーポリシー</h1></div>
<div class="doc">
<p>拓殖大学電気自動車同好会（以下「当会」）は、このホームページ（以下「本サイト」）で取り扱う個人情報を、次のとおり大切に扱います。</p>
<h2>1. お問い合わせでいただく情報</h2>
<p>お問い合わせの際にお知らせいただいたお名前・メールアドレス・お問い合わせ内容は、お問い合わせへの回答とその後のご連絡にのみ使い、対応が終わって必要がなくなったものは削除します。法令に基づく場合を除き、ご本人の同意なく第三者に渡すことはありません。</p>
<p>見学の申し込みには Google LLC の「Google フォーム」を使っています。入力いただいたお名前・メールアドレス・ご所属・希望日などは、見学のご連絡にのみ使い、上と同じように扱います。</p>
<h2>2. アクセス解析ツールについて</h2>
<p>本サイトでは、Google LLC のアクセス解析ツール「Google アナリティクス」を使っています。Google アナリティクスはデータを集めるために Cookie を使います。集めるデータに、お名前など個人を特定する情報は含みません。</p>
<p>この機能は、お使いのブラウザの設定で Cookie を無効にするか、<a href="https://tools.google.com/dlpage/gaoptout?hl=ja" target="_blank" rel="noopener">Google アナリティクス オプトアウト アドオン</a>を使うことで拒否できます。詳しくは <a href="https://marketingplatform.google.com/about/analytics/terms/jp/" target="_blank" rel="noopener">Google アナリティクス利用規約</a> と <a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener">Google のポリシーと規約</a> をご覧ください。</p>
<h2>3. 外部サービスの埋め込み</h2>
<p>本サイトでは、文字の表示に Google Fonts を使い、Google マップ・Instagram（POWR）など外部サービスの表示を埋め込んでいるページがあります。これらのページを開くと、各サービスにアクセスの情報が送られることがあります。扱いは各サービスのプライバシーポリシーに従います。</p>
<h2>4. お問い合わせ先</h2>
<p>このポリシーについてのお問い合わせは、<a href="mailto:{MAIL}">{MAIL}</a> までお送りください。</p>
<h2>5. 改定</h2>
<p>このポリシーは、必要に応じて予告なく改定することがあります。改定後の内容は本サイトに掲載したときから効力を持ちます。</p>
<p>制定：2026年12月22日　改定：2026年12月23日</p>
</div>
</div>'''),
]


def ver(path):
    """中身が変わったときだけ変わる番号。古い CSS・JS がブラウザに残るのを防ぐ"""
    return f"{path}?v={hashlib.md5((ROOT / path).read_bytes().replace(b"\r\n", b"\n")).hexdigest()[:8]}"


def nav_html(cur, R):
    items = "".join(
        f'<li><a href="{R}{path}"{" aria-current=" + chr(34) + "page" + chr(34) if cur == path else ""}>{escape(label)}</a></li>'
        for label, path in NAV)
    return f'''<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">メニュー</button>
<nav class="site-nav" id="site-nav" aria-label="サイトメニュー"><ul>{items}</ul></nav>'''


def footer_html(R):
    links = "".join(f'<li><a href="{R}{path}">{escape(label)}</a></li>' for label, path in NAV)
    return f'''<footer class="site-footer"><div class="wrap">
<div>
  <div>
    <img src="{R}brand/logo.png" alt="TAKUDEN FORMULA" width="1129" height="190" loading="lazy">
    <p>拓殖大学 電気自動車同好会<br>
    <a href="https://maps.app.goo.gl/1wz52J2cPn9HHVNx6" target="_blank" rel="noopener">〒193-0944 東京都八王子市館町815-1</a><br>
    <a href="https://maps.app.goo.gl/UjzgXU8LNeSVvXUd9" target="_blank" rel="noopener">学生交流会館 422号室</a><br>
    <a href="mailto:{MAIL}">{MAIL.replace("@", "@<wbr>")}</a><br>
    <a href="https://x.com/takudai_ev" target="_blank" rel="noopener">X</a>　<a href="https://www.instagram.com/takudai_ev/" target="_blank" rel="noopener">Instagram</a>　<a href="https://lin.ee/PRW5jYj" target="_blank" rel="noopener">公式LINE</a></p>
  </div>
  <div>
    <h2>サイトメニュー</h2>
    <ul class="links"><li><a href="{R}">トップ</a></li>{links}</ul>
  </div>
  <div>
    <h2>関連リンク</h2>
    <ul>
      <li><a href="https://www.takushoku-u.ac.jp/" target="_blank" rel="noopener">拓殖大学</a></li>
      <li><a href="https://www.jsae.or.jp/formula/" target="_blank" rel="noopener">学生フォーミュラ公式サイト</a></li>
      <li><a href="https://www.jsae.or.jp/" target="_blank" rel="noopener">自動車技術会</a></li>
    </ul>
  </div>
</div>
<p class="copy"><a href="{R}privacy/">プライバシーポリシー</a>　&copy; 拓殖大学 電気自動車同好会</p>
</div></footer>'''


def page_html(p):
    depth = p["path"].count("/")
    R = "../" * depth or "./"
    url = SITE + p["path"]
    full_title = SITE_NAME if p.get("top") else f'{p["title"]} - {SITE_NAME}'
    verify = ""
    vf = ROOT / VERIFY
    if p.get("top") and vf.exists():
        verify = vf.read_text(encoding="utf-8").strip() + "\n"
    preload = f'<link rel="preload" as="image" href="{R}{TOP_PHOTO}">\n' if p.get("top") else ""
    body = re.sub(r'(src|data-calendar)="\{R\}([^"]+\.js)"', lambda m: f'{m[1]}="{{R}}{ver(m[2])}"', p["body"]).replace("{R}", R)
    return f'''<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(full_title)}</title>
<meta name="description" content="{escape(p["desc"])}">
<link rel="canonical" href="{url}">
{verify}<meta property="og:type" content="{"website" if p.get("top") else "article"}">
<meta property="og:site_name" content="{escape(SITE_NAME)}">
<meta property="og:title" content="{escape(full_title)}">
<meta property="og:description" content="{escape(p["desc"])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}{TOP_PHOTO}">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@takudai_ev">
<link rel="icon" href="{R}brand/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700&amp;display=swap">
<link rel="stylesheet" href="{R}{ver("common/layout.css")}">
{preload}</head>
<body>
<a class="skip" href="#main">本文へ移動</a>
<header class="site-header"><div class="wrap">
<a class="site-logo" href="{R}"><img src="{R}brand/logo.png" alt="TAKUDEN FORMULA 拓殖大学電気自動車同好会（トップへ）" width="1129" height="190"></a>
{nav_html(p["path"], R)}
</div></header>
<main id="main">
{body}
</main>
{footer_html(R)}
<script src="{R}{ver("common/layout.js")}"></script>
<script src="{R}{ver("common/site.js")}"></script>
</body>
</html>
'''


def main():
    locs = []
    for p in PAGES:
        out = ROOT / p["path"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(page_html(p).encode("utf-8"))
        locs.append(f"  <url><loc>{SITE}{p['path']}</loc></url>")
        print("wrote", out.relative_to(ROOT))
    (ROOT / "sitemap.xml").write_bytes((
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(locs) + "\n</urlset>\n").encode("utf-8"))
    (ROOT / "404.html").write_bytes(f'''<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ページが見つかりません - {escape(SITE_NAME)}</title><meta name="robots" content="noindex">
<style>body{{font-family:"Noto Sans JP",system-ui,sans-serif;text-align:center;padding:80px 20px;color:#333}}a{{color:#b84a00}}</style></head>
<body><h1>ページが見つかりません</h1><p>お探しのページは移動したか、削除された可能性があります。</p>
<p><a href="{SITE}">トップページへ</a></p></body></html>
'''.encode("utf-8"))
    print("wrote sitemap.xml, 404.html")


if __name__ == "__main__":
    main()
