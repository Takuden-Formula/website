"""公開ページ（index.html など）を作るスクリプト。

ヘッダー・メニュー・フッターは全ページ同じなので、ここで1か所にまとめて書き、
各ページの index.html を作り直す。ページの中身（各ページの JS）は今までどおり
about/about.js などを直す。

使い方（リポジトリの一番上で）:  python _build/build_pages.py
"""
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://takuden-formula.github.io/website/"
SITE_NAME = "Takuden Formula：拓殖大学電気自動車同好会"
MAIL = "takushokudaidennkijidousha@gmail.com"
DEFAULT_DESC = "拓殖大学電気自動車同好会です。Takuden Formulaとして学生フォーミュラへの参戦を目指しています！"
HERO = [f"assets/jimdo/hero-{i:02d}.jpg" for i in range(1, 10)]
VERIFY = "assets/verify.txt"  # Search Console の確認タグ（1行）。無ければ入れない

# メニュー（Jimdo と同じ並び）。(表示名, パス, 子メニュー)
NAV = [
    ("Home", "", []),
    ("What's FSAEJ?", "what-s-fsaej/", [("About us", "what-s-fsaej/about-us/"), ("History", "what-s-fsaej/history/")]),
    ("Gallery", "gallery/", []),
    ("Join Us", "join-us/", []),
    ("Report", "report/", []),
    ("Sponsors", "sponsors/", []),
    ("Contact", "contact/", []),
]


def root_js(name, js):
    return f'<div id="{name}-root"></div>\n<script src="{{R}}{js}"></script>'


PAGES = [
    dict(path="", title="Takuden Formula", desc=DEFAULT_DESC, top=True,
         body=root_js("takuden", "jimdo-top/takuden.js")),
    dict(path="what-s-fsaej/", title="学生フォーミュラとは",
         desc="学生フォーミュラ（全日本学生フォーミュラ大会）とはどんな大会か、拓殖大学電気自動車同好会（Takuden Formula）が紹介します。",
         body='<p class="tf-h1" aria-hidden="true">学生フォーミュラとは</p>\n<hr class="tf-hr">\n'
              '<p class="tf-lead">About Student Formula</p>\n' + root_js("fsaej", "fsaej/fsaej.js")),
    dict(path="what-s-fsaej/about-us/", title="About Us",
         desc="拓殖大学電気自動車同好会（Takuden Formula）について。チームの紹介と活動内容。",
         body=root_js("about", "about/about.js")),
    dict(path="what-s-fsaej/history/", title="History",
         desc="拓殖大学電気自動車同好会（Takuden Formula）のあゆみ。",
         body=root_js("history", "history/history.js")),
    dict(path="gallery/", title="Gallery",
         desc="拓殖大学電気自動車同好会（Takuden Formula）の活動写真。",
         body=root_js("gallery", "gallery/gallery.js")),
    dict(path="join-us/", title="Join Us",
         desc="拓殖大学電気自動車同好会（Takuden Formula）の部員募集・見学のご案内。",
         body='<div class="tf-posters">\n'
              '<img src="{R}assets/jimdo/joinus-1.jpg" alt="部員募集のポスター（1枚目）" width="1038" height="1431">\n'
              '<img src="{R}assets/jimdo/joinus-2.jpg" alt="部員募集のポスター（2枚目）" width="1038" height="1431" loading="lazy">\n'
              '</div>\n' + root_js("joinus", "joinus/joinus.js")),
    dict(path="report/", title="Report",
         desc="拓殖大学電気自動車同好会（Takuden Formula）の活動報告書。",
         body=root_js("report", "report/report.js")),
    dict(path="sponsors/", title="Sponsors",
         desc="拓殖大学電気自動車同好会（Takuden Formula）をご支援いただいているスポンサーの皆さま。",
         body=root_js("sponsors", "sponsors/sponsors.js")),
    dict(path="contact/", title="お問い合わせ",
         desc="拓殖大学電気自動車同好会（Takuden Formula）へのお問い合わせ。SNS・メール・アクセス。",
         body=f'''<h1 class="tf-h1">お問い合わせ</h1>
<hr class="tf-hr">
<div class="tf-row">
  <h2 class="tf-h2">SNSから連絡</h2>
  <div>{root_js("contact", "contact/contact.js")}</div>
</div>
<div class="tf-row">
  <h2 class="tf-h2">フォームから連絡</h2>
  <form class="tf-form" data-to="{MAIL}">
    <label>ご氏名 *<input name="name" required maxlength="100" autocomplete="name"></label>
    <label>メールアドレス *<input name="email" type="email" required maxlength="200" autocomplete="email"></label>
    <label>お問い合わせ内容 *<textarea name="message" required></textarea></label>
    <p class="tf-note">「送信」を押すと、お使いのメールソフトに入力内容が入った新しいメールが開きます。そのまま送信してください。
      メールソフトが開かないときは <a href="mailto:{MAIL}">{MAIL}</a> へ直接お送りください。
      いただいた個人情報は、お問い合わせへの回答にのみ使います（<a href="{{R}}privacy/">プライバシーポリシー</a>）。</p>
    <button type="submit">送信</button>
    <p class="tf-note tf-sent" role="status" hidden></p>
  </form>
</div>
<div class="tf-row">
  <div>
    <h2 class="tf-h2">拓殖大学へのアクセス</h2>
    <p class="tf-text">拓殖大学<br>〒193-0944<br>東京都八王子市館町815-1</p>
  </div>
  <iframe class="tf-map" title="拓殖大学 八王子国際キャンパスの地図" loading="lazy"
    src="https://maps.google.com/maps?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%85%AB%E7%8E%8B%E5%AD%90%E5%B8%82%E9%A4%A8%E7%94%BA815-1&amp;z=15&amp;output=embed"
    referrerpolicy="no-referrer-when-downgrade"></iframe>
</div>'''),
    dict(path="privacy/", title="プライバシーポリシー",
         desc="拓殖大学電気自動車同好会（Takuden Formula）ホームページのプライバシーポリシー。",
         body=f'''<h1 class="tf-h1">プライバシーポリシー</h1>
<hr class="tf-hr">
<div class="tf-doc">
<p>拓殖大学電気自動車同好会（以下「当会」）は、このホームページ（以下「本サイト」）で取り扱う個人情報を、次のとおり大切に扱います。</p>
<h2>1. お問い合わせでいただく情報</h2>
<p>お問い合わせの際にお知らせいただいたお名前・メールアドレス・お問い合わせ内容は、お問い合わせへの回答とその後のご連絡にのみ使い、対応が終わって必要がなくなったものは削除します。法令に基づく場合を除き、ご本人の同意なく第三者に渡すことはありません。</p>
<h2>2. アクセス解析ツールについて</h2>
<p>本サイトでは、Google LLC のアクセス解析ツール「Google アナリティクス」を使っています。Google アナリティクスはデータを集めるために Cookie を使います。集めるデータに、お名前など個人を特定する情報は含みません。</p>
<p>この機能は、お使いのブラウザの設定で Cookie を無効にするか、<a href="https://tools.google.com/dlpage/gaoptout?hl=ja" target="_blank" rel="noopener">Google アナリティクス オプトアウト アドオン</a>を使うことで拒否できます。詳しくは <a href="https://marketingplatform.google.com/about/analytics/terms/jp/" target="_blank" rel="noopener">Google アナリティクス利用規約</a> と <a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener">Google のポリシーと規約</a> をご覧ください。</p>
<h2>3. 外部サービスの埋め込み</h2>
<p>本サイトでは、文字の表示に Google Fonts を使い、Google マップ・Instagram（POWR）など外部サービスの表示を埋め込んでいるページがあります。これらのページを開くと、各サービスにアクセスの情報が送られることがあります。扱いは各サービスのプライバシーポリシーに従います。</p>
<h2>4. お問い合わせ先</h2>
<p>このポリシーについてのお問い合わせは、<a href="mailto:{MAIL}">{MAIL}</a> までお送りください。</p>
<h2>5. 改定</h2>
<p>このポリシーは、必要に応じて予告なく改定することがあります。改定後の内容は本サイトに掲載したときから効力を持ちます。</p>
<p>制定：2026年12月22日</p>
</div>'''),
]


def cur_attr(cur, path):
    return ' aria-current="page"' if cur == path else ""


def nav_html(cur, R):
    items = []
    for label, path, sub in NAV:
        aria = cur_attr(cur, path)
        if not aria and any(cur == p for _, p in sub):
            aria = ' class="tf-parent-cur"'
        s = f'<li><a href="{R}{path}"{aria}>{escape(label)}</a>'
        if sub:
            s += '<ul class="tf-sub">' + "".join(
                f'<li><a href="{R}{p}"{cur_attr(cur, p)}>{escape(l)}</a></li>' for l, p in sub) + "</ul>"
        items.append(s + "</li>")
    return ('<nav class="tf-nav" aria-label="サイトメニュー">\n'
            '<button class="tf-menu-btn" type="button" aria-expanded="false">Menu</button>\n'
            "<ul>" + "".join(items) + "</ul>\n</nav>")


def footer_html(R):
    return f'''<footer class="tf-footer">
<div class="tf-footer-cols">
  <div>
    <h2>サイトメニュー</h2>
    <ul>
      <li><a href="{R}">Home</a></li>
      <li><a href="{R}what-s-fsaej/about-us/">About us</a></li>
      <li><a href="{R}what-s-fsaej/">学生フォーミュラとは</a></li>
      <li><a href="{R}report/">Report</a></li>
      <li><a href="{R}what-s-fsaej/history/">History</a></li>
      <li><a href="{R}gallery/">Gallery</a></li>
      <li><a href="{R}join-us/">Join Us</a></li>
      <li><a href="{R}sponsors/">Sponsors</a></li>
      <li><a href="{R}contact/">Contact</a></li>
    </ul>
  </div>
  <div>
    <h2>拓殖大学　電気自動車同好会</h2>
    <p><a href="https://maps.app.goo.gl/1wz52J2cPn9HHVNx6" target="_blank" rel="noopener">〒193-0944 東京都八王子市館町815-1</a><br>
    <a href="https://maps.app.goo.gl/UjzgXU8LNeSVvXUd9" target="_blank" rel="noopener">学生交流会館 422号室</a><br>
    E-mail: <a href="mailto:{MAIL}">{MAIL}</a><br>
    X: <a href="https://x.com/takudai_ev" target="_blank" rel="noopener">@takudai_ev</a><br>
    Instagram: <a href="https://www.instagram.com/takudai_ev/" target="_blank" rel="noopener">@takudai_ev</a></p>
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
<p class="tf-meta"><a href="{R}privacy/">プライバシーポリシー</a> | &copy; 拓殖大学電気自動車同好会</p>
</footer>'''


def page_html(p):
    depth = p["path"].count("/")
    R = "../" * depth
    url = SITE + p["path"]
    full_title = SITE_NAME if p.get("top") else f'{p["title"]} - {SITE_NAME}'
    verify = ""
    vf = ROOT / VERIFY
    if p.get("top") and vf.exists():
        verify = vf.read_text(encoding="utf-8").strip() + "\n"
    body = p["body"].replace("{R}", R)
    hero = ",".join(R + h for h in HERO)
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
<meta property="og:image" content="{SITE}assets/jimdo/hero-04.jpg">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@takudai_ev">
<link rel="icon" href="{R}brand/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;700;900&amp;family=Advent+Pro:wght@700&amp;family=ABeeZee:ital@1&amp;family=Kelly+Slab&amp;display=swap">
<link rel="stylesheet" href="{R}common/layout.css">
<link rel="preload" as="image" href="{R}{HERO[0]}">
</head>
<body>
<a class="tf-skip" href="#main">本文へ移動</a>
<div class="tf-bg" data-images="{hero}" aria-hidden="true"></div>
<header class="tf-header">
<p class="tf-title"><a href="{R}"><span>Takuden Formula</span><span>拓殖大学電気自動車同好会</span></a></p>
</header>
{nav_html(p["path"], R)}
<main id="main" class="tf-main{' tf-main--flush' if p.get('top') else ''}">
{body}
</main>
{footer_html(R)}
<script src="{R}common/layout.js"></script>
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
<style>body{{font-family:"Noto Sans JP",system-ui,sans-serif;text-align:center;padding:80px 20px;color:#333}}a{{color:#ff5a00}}</style></head>
<body><h1>ページが見つかりません</h1><p>お探しのページは移動したか、削除された可能性があります。</p>
<p><a href="{SITE}">トップページへ</a></p></body></html>
'''.encode("utf-8"))
    print("wrote sitemap.xml, 404.html")


if __name__ == "__main__":
    main()
