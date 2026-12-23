/* ============================================================
   TAKUDEN — 「活動報告書」ページの中身
   #report-root に描く。見た目は common/layout.css。
   新しい号を載せるとき:
     1) report/files/ に report-NN.pdf と cover-NN.jpg（1ページ目, 幅640px）を置く
     2) 下の REPORTS の先頭に1件足す
     3) トップの LATEST_REPORT（jimdo-top/takuden.js）と sponsors.js の見本リンクも直す
   紹介スライドを差し替えるとき: files/slides-intro.pdf と cover-slides-intro.jpg を置き換え、SLIDES を直す
   ============================================================ */
(function () {
  "use strict";
  var BASE = document.currentScript.src.replace(/\/report\/report\.js.*$/, "");
  var FILES = BASE + "/report/files/";

  // 新しい号ほど上に
  var REPORTS = [
    {
      no: 6, period: "2026年8〜10月", file: "06",
      title: "モーターの無負荷試験と紅陵祭",
      points: ["デンソー様のモーター・インバータで無負荷試験に成功", "学生フォーミュラ日本大会2026に学生スタッフとして参加", "ERK Cup 第2戦・第3戦に参加（第2戦 L1クラス3位）", "紅陵祭2026での体験企画と新しいチームロゴの制定"]
    },
    {
      no: 5, period: "2026年5〜8月", file: "05",
      title: "新入部員の技術教育とインバータのCAN通信",
      points: ["新入部員向けの技術講習（ESP32 の電子工作・3D CAD）", "日本サーモエナー株式会社様へ活動報告", "トヨタ自動車株式会社様によるバッテリー安全講習会", "インバータとのCAN通信でモーターの回転数・温度を取得"]
    },
    {
      no: 4, period: "2026年春", file: "04",
      title: "新歓・試乗会と駆動系・バッテリーの調達",
      points: ["三和電気計器株式会社様より測定機器をご寄贈", "新歓ロードで車両「X-01」を展示", "新入生向け EV カート試乗会を開催", "リアホーシング・副変速機の調達、バッテリーユニットのご支援"]
    },
    {
      no: 3, period: "2025年10・11月", file: "03",
      title: "紅陵祭と車両のCAD化",
      points: ["紅陵祭でブルドーザー型ロボットの「お菓子取り」企画", "フレーム・モーター・インバータ・ラジエーターの CAD 化", "株式会社アイシン様のご訪問"]
    },
    {
      no: 2, period: "2025年8・9月", file: "02",
      title: "モーター・インバータの受け取りと大会スタッフ",
      points: ["株式会社デンソー様よりインバータとモーターを受け取り", "学生フォーミュラ日本大会2025に学生スタッフとして参加", "いただいたフレームの CAD 化と CAN の学習"]
    },
    {
      no: 1, period: "2025年6・7月", file: "01",
      title: "シャシーの受け取りと模擬車検会",
      points: ["高尾祭でたこ焼き販売・バイク展示", "トヨタ東京自動車大学校様よりフォーミュラシャシーをいただく", "関東支部 EV 模擬車検会に参加"]
    }
  ];

  // 同好会紹介スライド（PDF）
  var SLIDES = {
    file: "slides-intro", date: "2026年12月", pages: 18, ver: "20261223b",
    title: "拓殖大学 電気自動車同好会紹介",
    sub: "学生フォーミュラ日本大会2027 初参戦に向けて",
    points: ["学生フォーミュラとは・チームの体制", "2027年車両のコンセプトとパワートレイン", "ロードマップと、いま取り組んでいること", "活動・広報・ご支援企業の皆様とご支援のお願い"]
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function item(d) {
    return '<li><a class="cover" href="' + d.pdf + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img loading="lazy" src="' + FILES + d.img + '" alt=""></a>' +
      '<div><h3>' + esc(d.head) + '</h3><p class="date">' + esc(d.date) + '</p><p><b>' + esc(d.sub) + '</b></p>' +
      '<ul class="dots">' + d.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + '</ul>' +
      '<p><a href="' + d.pdf + '" target="_blank" rel="noopener" aria-label="' + esc(d.head) + 'のPDFを開く（新しいタブ）">PDFを開く</a></p></div></li>';
  }

  document.getElementById("report-root").innerHTML = `
<div class="wrap">
  <div class="page-head">
    <h1>活動報告書</h1>
    <p class="lead">ご支援いただいている企業の皆様へお送りしている活動報告書です。PDFで全文をご覧いただけます。</p>
  </div>
  <section>
    <h2>報告書の一覧</h2>
    <ul class="reports">${REPORTS.map(function (r) {
      return item({ pdf: FILES + "report-" + r.file + ".pdf", img: "cover-" + r.file + ".jpg", head: "第" + r.no + "回 活動報告書", date: r.period, sub: r.title, points: r.points });
    }).join("")}</ul>
  </section>
  <section>
    <h2>紹介スライド</h2>
    <p class="intro">企業の皆様へのご説明に使っている、当会の紹介スライドです。</p>
    <ul class="reports wide">${item({ pdf: FILES + SLIDES.file + ".pdf" + (SLIDES.ver ? "?v=" + SLIDES.ver : ""), img: "cover-" + SLIDES.file + ".jpg", head: SLIDES.title, date: SLIDES.date + "・全" + SLIDES.pages + "枚", sub: SLIDES.sub, points: SLIDES.points })}</ul>
  </section>
</div>`;
})();
