/* ============================================================
   TAKUDEN — トップページの中身
   #takuden-root に描く。見た目は common/layout.css、写真の拡大は common/layout.js。
   お知らせを足すとき: NEWS の先頭に1件足す（トップには新しい5件ほどを残す）。
   活動報告書の新しい号を出したとき: LATEST_REPORT を直す。
   ============================================================ */
(function () {
  "use strict";
  // このファイルの場所からサイトの一番上の URL を決める（公開サイトでも手元の確認でも同じに動く）
  var BASE = document.currentScript.src.replace(/\/jimdo-top\/takuden\.js.*$/, "");

  // 大会の会期（日本時間）。残り日数に使う
  var EVENT_START = new Date("2027-08-23T00:00:00+09:00");
  var EVENT_END = new Date("2027-08-29T00:00:00+09:00");

  var LATEST_REPORT = { no: 6, file: "report-06.pdf" };

  // [datetime, 表示する日付, 見出し, 本文]
  var NEWS = [
    ["2026-12-06", "2026年12月6日", "ERK Cup 第4戦（栃木）L1クラス2位", "フェスティカサーキット栃木での32分間耐久レースに、チーム「WOODS Engineering」（#54）の一員として参加しました。ポールポジションからスタートし、L1クラス（リチウム60V以下）で2位に入りました。第4戦終了時点のシリーズポイントは同クラス3位です。"],
    ["2026-11-21", "2026年11月21日", "日本EVフェスティバル2026に運営スタッフとして参加", "横浜・日本大通り（神奈川県庁前）で開かれた日本EVフェスティバル2026に、運営スタッフとして参加しました。会場では電気自動車や電気カートの展示に触れ、企業の方々とも交流しました。"],
    ["2026-11", "2026年11月", "新しい執行部が始動", "1年生の会長のもと、学生フォーミュラ日本大会2027への初参戦に向けた新しい体制で活動を始めました。"],
    ["2026-11-02", "2026年10月31日〜11月2日", "紅陵祭2026に出展しました", "文京キャンパスの教室企画で、3Dプリンタで作った遊星歯車キーホルダーの組み立て体験、自作ラジコンの操作体験、運転ゲーム、モーター試験の動画とパネル展示を行いました。ご来場ありがとうございました。"],
    ["2026-10-26", "2026年10月26日", "モーターの無負荷回転試験に成功", "車両に使うモーターとインバータに高電圧をかけ、負荷をつながない状態での回転に成功しました。停止から放電までの手順も確認しています。"]
  ];

  // 見学申し込みの Google フォーム（joinus/joinus.js の FORM と同じ）
  var FORM = "https://docs.google.com/forms/d/e/1FAIpQLSfQ1dg9RDwfw07W-tmxG_C-pPUy0jQPn0fGZfoN76AAF-VtQQ/viewform";

  var PLANS = [
    ["2026年12月〜", "フレームと電池箱の設計、プリチャージ回路・ディスチャージ回路の追加"],
    ["2027年1月18日〜21日", "学生フォーミュラ日本大会2027への参加申し込み"],
    ["2027年3月", "車体の構造（SES）と電気系統（ESF）の審査書類を大会事務局へ提出（初回）"],
    ["2027年3月ごろ", "電池を使った高電圧システム全体の机上試験"],
    ["2027年5〜6月", "コスト・デザインの審査書類を提出"],
    ["2027年8月23日〜28日", "学生フォーミュラ日本大会2027（Aichi Sky Expo）への初参戦を目指して、車両の設計・製作を進めています"]
  ];

  // [写真, 写真の説明, 見出し, 本文]
  var ACTIVITIES = [
    ["photos/daily-frame1.jpg", "部室で車体フレームを組み立てる部員", "フォーミュラ製作", "譲り受けたフレームをもとに、足回りの設計・溶接、高電圧回路、車両の制御プログラムまで、部員で分担して製作しています。モーター・インバータと電池は企業様からお借りしています。"],
    ["photos/erk-kart.jpg", "チーム#54の電気カート", "レース", "学生フォーミュラ日本大会への参戦準備に加え、電気カートの耐久レース ERK Cup にも参加しています。"],
    ["photos/daily-soldering.jpg", "はんだ付けを練習する新入部員", "勉強会", "新入部員向けに、マイコンでモーターを動かす入門などの勉強会を開いています。"],
    ["photos/exhibit.jpg", "紅陵祭でのフレーム模型と部品の展示", "文化祭", "高尾祭・紅陵祭で、自作ラジコンの操作体験や、3Dプリンタで作った遊星歯車キーホルダーの組み立て体験、フレーム模型と部品の展示を行っています。"],
    ["assets/jimdo/ia53da6b245e19f6f.jpg", "日産回路講座に参加したときの集合写真", "講習会・見学", "自動車技術会の講習会や、他大学チームとの交流に参加しています。日本EVフェスティバル2026では運営スタッフも務めました。"],
    ["assets/jimdo/i89b009d85d7d19c2.png", "デンソー様の本社を見学する部員", "企業の皆様との交流", "企業の皆様から部品や機材のご提供をいただき、バッテリー安全講習会などの技術指導も受けています。"]
  ];

  // 一番上で横に流れる大きな写真。1枚目は _build/build_pages.py の TOP_PHOTO と同じにする。[ファイル名, 説明, 切り抜きの縦位置]
  var SLIDES = [
    ["daily-frame2.jpg", "部室で車体フレームの作業をする部員", "30%"],
    ["kart-run.jpg", "学内を走るEVカート", "50%"],
    ["noload-test.jpg", "モーターとインバータの無負荷回転試験", "50%"],
    ["daily-soldering.jpg", "はんだ付けを練習する新入部員", "40%"],
    ["kart-54.jpg", "チーム#54の電気カートでの走行", "40%"],
    ["exhibit.jpg", "紅陵祭で展示した部品とパネル", "45%"]
  ];

  // トップに出す写真（全部は Gallery ページ）。[ファイル名, 説明]
  var PHOTOS = [
    ["daily-harness.jpg", "高電圧ケーブルの配線（2026年12月）"],
    ["erk-rd4.jpg", "ERK Cup 第4戦（栃木）、L1クラス2位（2026年12月）"],
    ["tester.jpg", "三和電気計器様のデジタルマルチメータで電圧を測定（2026年11月）"],
    ["evfes-course.jpg", "日本EVフェスティバル2026の会場の電気カート（2026年11月）"],
    ["ryoryo-logo.jpg", "紅陵祭2026の教室展示（2026年10〜11月）"],
    ["noload-test.jpg", "モーター・インバータの無負荷回転試験（2026年10月）"],
    ["welding.jpg", "部室での溶接作業（2026年）"],
    ["kart-54.jpg", "学内でのEVカート走行（2026年）"]
  ];

  // 支援企業のロゴ（50音順。くわしい内容は sponsors/sponsors.js）。[社名, ロゴのファイル名（無ければ社名を文字で出す）, 公式サイト（無ければリンクなし）]
  var LOGOS = [
    ["株式会社アイシン", "aisin.png", "https://www.aisin.com/jp/"],
    ["アンシス・ジャパン株式会社", "ansys.png", "https://ansys.synopsys.com/ja-jp"],
    ["Olds Motors", "", ""],
    ["三和電気計器株式会社", "sanwa.png", "https://www.sanwa-meter.co.jp/japan/index.html"],
    ["ZONe", "zone.jpg", "https://zone-energy.jp/"],
    ["ダッソー・システムズ株式会社", "solidworks.png", "https://www.3ds.com/ja/"],
    ["株式会社デンソー", "denso.png", "https://www.denso.com/jp/ja/"],
    ["東栄株式会社", "toei.png", "https://labinox.co.jp/"],
    ["トヨタ自動車株式会社", "toyota.png", "https://global.toyota/"],
    ["株式会社日本サーモエナー", "nthermo.png", "https://www.n-thermo.co.jp/"],
    ["Bender", "bender.png", "https://www.bender.de/en/"],
    ["矢崎総業株式会社", "yazaki.jpg", "https://www.yazaki-group.com/"],
    ["ワイズトレーディング株式会社", "wise.jpg", "https://wise-staff.com/"]
  ];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // 横に流れるロゴの列。切れ目なく流すため、同じ列を2つ並べる（2つ目は読み上げない）
  function logoList(attr) {
    return "<ul" + attr + ">" + LOGOS.map(function (l) {
      var logo = l[1] ? '<img src="' + BASE + '/sponsors/logos/' + l[1] + '" alt="' + esc(l[0]) + '">' : "<span>" + esc(l[0]) + "</span>";
      if (l[2]) logo = '<a href="' + esc(l[2]) + '" target="_blank" rel="noopener" aria-label="' + esc(l[0]) + 'の公式サイト（新しいタブ）"' + (attr ? ' tabindex="-1"' : "") + ">" + logo + "</a>";
      return "<li>" + logo + "</li>";
    }).join("") + "</ul>";
  }

  // 大会までの残り日数（日本時間の日付で数える）
  function countText() {
    var now = new Date();
    if (now >= EVENT_END) return "";
    if (now >= EVENT_START) return "学生フォーミュラ日本大会2027は会期中です（8月28日まで）";
    var day = function (d) { return Math.floor((d.getTime() + 9 * 3600000) / 86400000); };
    return "大会初日（2027年8月23日）まで、あと" + (day(EVENT_START) - day(now)) + "日";
  }

  var HTML = `
<div class="top-photo" role="group" aria-label="活動の写真">
  <div class="slides">${SLIDES.map(function (s, i) {
    return `<img src="${BASE}/photos/${s[0]}" alt="${esc(s[1])}" width="1600" height="1200" style="object-position:50% ${s[2]}"${i ? ' loading="lazy"' : ""}>`;
  }).join("")}</div>
</div>
<div class="wrap">
  <div class="top-intro">
    <div>
      <h1>拓殖大学<br>電気自動車同好会</h1>
      <p class="en">Takuden Formula</p>
    </div>
    <div>
      <p class="text">八王子国際キャンパスを拠点に、電気で走るフォーミュラカーを自分たちで設計・製作しているチームです。学生フォーミュラ日本大会2027（EVクラス）への初参戦を目指し、企業の皆様のご支援をいただきながら活動しています。</p>
      <p class="count">${countText()}</p>
    </div>
  </div>
  <div class="guide">
    <div class="visit">
      <h2>見学に来ませんか</h2>
      <p>毎週水曜・金曜の15:45〜19:25に、八王子国際キャンパスで活動しています。学部・学年・経験は問いません。「話だけ聞きたい」も歓迎です。</p>
      <div class="btns">
        <a class="btn btn-main" href="${FORM}" target="_blank" rel="noopener">見学を申し込む</a>
        <a class="btn" href="${BASE}/join-us/">部員募集のご案内</a>
      </div>
    </div>
    <div class="corp">
      <h2>企業の皆様へ</h2>
      <p>部品・材料のご提供や技術指導など、ご支援いただける企業様を募集しています。</p>
      <p class="links"><a href="${BASE}/sponsors/#wanted">スポンサー募集のご案内</a><a href="${BASE}/report/files/${LATEST_REPORT.file}" target="_blank" rel="noopener">最新の活動報告書（第${LATEST_REPORT.no}回・PDF）</a></p>
    </div>
  </div>

  <section id="news">
    <h2>お知らせ</h2>
    <ol class="news">${NEWS.map(function (n) {
      return '<li><time datetime="' + n[0] + '">' + esc(n[1]) + '</time><div><h3>' + esc(n[2]) + '</h3><p>' + esc(n[3]) + '</p></div></li>';
    }).join("")}</ol>
  </section>

  <section id="plans">
    <h2>今後の予定</h2>
    <table class="table"><tbody>${PLANS.map(function (p) { return '<tr><th scope="row">' + esc(p[0]) + '</th><td>' + esc(p[1]) + '</td></tr>'; }).join("")}</tbody></table>
  </section>

  <section id="about">
    <h2>チームについて</h2>
    <div class="cols-2">
      <div>
        <table class="table"><tbody>
          <tr><th scope="row">活動開始</th><td>1994年</td></tr>
          <tr><th scope="row">部員</th><td>約15名</td></tr>
          <tr><th scope="row">定例活動</th><td>毎週水曜・金曜の4・5限</td></tr>
          <tr><th scope="row">場所</th><td>八王子国際キャンパス<br>学生交流会館 422号室・実験実習工場横 倉庫</td></tr>
          <tr><th scope="row">目標</th><td>学生フォーミュラ日本大会2027<br>（EVクラス）初参戦</td></tr>
        </tbody></table>
        <p class="more"><a href="${BASE}/what-s-fsaej/about-us/">チーム紹介</a>　<a href="${BASE}/what-s-fsaej/">学生フォーミュラとは</a></p>
      </div>
      <figure><img src="${BASE}/photos/frame-cad.jpg" alt="フレームのCADモデル" width="1400" height="831" loading="lazy"><figcaption class="note">設計中のフレーム（CAD）</figcaption></figure>
    </div>
  </section>

  <section id="activities">
    <h2>活動内容</h2>
    <ul class="cols-3">${ACTIVITIES.map(function (a) {
      return '<li><img class="pic" loading="lazy" src="' + BASE + '/' + a[0] + '" alt="' + esc(a[1]) + '"><h3>' + esc(a[2]) + '</h3><p>' + esc(a[3]) + '</p></li>';
    }).join("")}</ul>
  </section>

  <section id="sponsors">
    <h2>ご支援いただいている皆様</h2>
    <div class="logos"><div class="logos-track">${logoList("")}${logoList(' aria-hidden="true"')}</div></div>
    <p class="more logos-more"><a href="${BASE}/sponsors/">ご支援の内容・スポンサー募集</a><button type="button" id="logos-stop">ロゴの動きを止める</button></p>
  </section>

  <section id="photos">
    <h2>最近の写真</h2>
    <div class="photos">${PHOTOS.map(function (p) {
      return '<figure><a href="' + BASE + '/photos/' + p[0] + '" data-cap="' + esc(p[1]) + '"><img loading="lazy" src="' + BASE + '/photos/' + p[0] + '" alt="' + esc(p[1]) + '"></a><figcaption>' + esc(p[1]) + '</figcaption></figure>';
    }).join("")}</div>
    <p class="more"><a href="${BASE}/gallery/">活動写真をすべて見る</a></p>
  </section>

  <section id="instagram">
    <span id="social"></span>
    <h2>Instagram</h2>
    <div class="powr-instagram-feed" id="31fb00ef_1766752302"></div>
    <p class="more"><a href="https://www.instagram.com/takudai_ev/" target="_blank" rel="noopener">Instagram（@takudai_ev）を開く</a></p>
  </section>

  <section id="calendar">
    <h2>活動カレンダー</h2>
    <div id="calendar-root"></div>
  </section>

  <section id="contact">
    <h2>連絡先</h2>
    <table class="table"><tbody>
      <tr><th scope="row">メール</th><td><a href="mailto:takushokudaidennkijidousha@gmail.com">takushokudaidennkijidousha@<wbr>gmail.com</a></td></tr>
    </tbody></table>
  </section>

  <section>
    <h2>公式SNS</h2>
    <ul class="sns" data-sns></ul>
  </section>
</div>`;

  document.getElementById("takuden-root").innerHTML = HTML;

  document.getElementById("logos-stop").addEventListener("click", function () {
    var stopped = document.querySelector(".logos").classList.toggle("stopped");
    this.textContent = stopped ? "ロゴを流す" : "ロゴの動きを止める";
  });

  // Instagram の投稿一覧（POWR）は、画面に近づいてから読み込む
  var feed = document.querySelector(".powr-instagram-feed");
  var loadFeed = function () {
    var s = document.createElement("script");
    s.src = "https://www.powr.io/powr.js?platform=jimdo";
    document.body.appendChild(s);
  };
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); loadFeed(); }
    }, { rootMargin: "700px" });
    io.observe(feed);
  } else loadFeed();

  // 活動カレンダー（calendar/calendar.js）。番号付きの URL は build_pages.py が data-calendar に入れる
  var cal = document.createElement("script");
  cal.src = document.getElementById("takuden-root").getAttribute("data-calendar") || BASE + "/calendar/calendar.js";
  document.body.appendChild(cal);
})();
