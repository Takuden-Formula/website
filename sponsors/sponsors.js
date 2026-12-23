/* ============================================================
   TAKUDEN — 「支援企業」ページの中身
   #sponsors-root に描く。見た目は common/layout.css。
   企業を足す・直すときは SPONSORS だけ編集（50音順）。トップのロゴ欄は jimdo-top/takuden.js の LOGOS。
   ============================================================ */
(function () {
  "use strict";
  var BASE = document.currentScript.src.replace(/\/sponsors\/sponsors\.js.*$/, "");

  /* name: 表示名 / what: ご支援内容 / url: 関連サイト / logo: sponsors/logos/ のファイル名（無ければ社名を文字で表示） */
  var SPONSORS = [
    { name: "株式会社アイシン", what: "電動ウォーターポンプをご提供いただき、冷却系の技術指導もいただいています。", url: "https://www.aisin.com/jp/", logo: "aisin.png" },
    { name: "アンシス・ジャパン株式会社", what: "解析ソフト Ansys のライセンスをご提供いただいています。", url: "https://ansys.synopsys.com/ja-jp", logo: "ansys.png" },
    { name: "Olds Motors", what: "タイヤとホイールをご提供いただきました。", url: "", logo: "" },
    { name: "三和電気計器株式会社", what: "絶縁抵抗計 MG102 とデジタルマルチメータ CD5002 をご寄贈いただき、高電圧の安全管理についてご指導いただきました。", url: "https://www.sanwa-meter.co.jp/japan/index.html", logo: "sanwa.png" },
    { name: "ZONe", what: "エナジードリンクをご提供いただきました。", url: "https://zone-energy.jp/", logo: "zone.jpg" },
    { name: "ダッソー・システムズ株式会社", what: "3D CAD「SOLIDWORKS」のライセンスをご支援いただいています。", url: "https://www.3ds.com/ja/", logo: "solidworks.png" },
    { name: "株式会社デンソー", what: "車両に使うモーター・インバータをご貸与いただき、技術的なご支援もいただいています。", url: "https://www.denso.com/jp/ja/", logo: "denso.png" },
    { name: "東栄株式会社", what: "高電圧の電池を扱うときの安全対策として、ファイアーブランケットを協賛価格でご提供いただきました。", url: "https://labinox.co.jp/", logo: "toei.png" },
    { name: "トヨタ自動車株式会社", what: "2027年大会に向けた電池モジュールをご貸与いただき、バッテリー安全講習会など技術的なご支援もいただいています。", url: "https://global.toyota/", logo: "toyota.png" },
    { name: "株式会社日本サーモエナー", what: "活動へのご協賛をいただいています。", url: "https://www.n-thermo.co.jp/", logo: "nthermo.png" },
    { name: "Bender", what: "Bender社の絶縁監視装置 IR155-3204 をご提供いただきました。", url: "https://www.bender.de/en/", logo: "bender.png" },
    { name: "矢崎総業株式会社", what: "高電圧回路に使うサービスプラグと、防水コネクタをご提供いただきました。", url: "https://www.yazaki-group.com/", logo: "yazaki.jpg" },
    { name: "ワイズトレーディング株式会社", what: "3D CAD「NX」の体験の機会をいただいています。", url: "https://wise-staff.com/", logo: "wise.jpg" }
  ];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  document.getElementById("sponsors-root").innerHTML = `
<div class="wrap">
  <div class="page-head">
    <h1>ご支援いただいている皆様</h1>
    <p class="lead">私たちの活動は、多くの企業・団体の皆様のご理解とご支援に支えられています。心より御礼申し上げます。（50音順）</p>
  </div>
  <section>
    <ul class="sponsors">${SPONSORS.map(function (sp) {
      var logo = sp.logo ? '<img loading="lazy" alt="" src="' + BASE + '/sponsors/logos/' + sp.logo + '">' : '<span aria-hidden="true">' + esc(sp.name) + '</span>';
      // ロゴも公式サイトへのリンクにする。下の「公式サイト」と同じ行き先なので、読み上げと Tab 移動では飛ばす
      if (sp.url) logo = '<a href="' + esc(sp.url) + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' + logo + '</a>';
      return '<li><div class="logo">' + logo + '</div>' +
        '<div><h2 class="plain">' + esc(sp.name) + '</h2><p>' + esc(sp.what) + '</p>' +
        (sp.url ? '<p><a href="' + esc(sp.url) + '" target="_blank" rel="noopener" aria-label="' + esc(sp.name) + 'の公式サイト（新しいタブ）">公式サイト</a></p>' : "") + '</div></li>';
    }).join("")}</ul>
  </section>
  <section id="wanted">
    <h2>スポンサー募集</h2>
    <p class="intro">学生フォーミュラ日本大会2027（EVクラス）への初参戦に向けて、車両を製作しています。部品や材料のご提供、加工、ソフトウェアのライセンス、技術的なご指導など、ご支援いただける企業様・個人の方を探しています。</p>
    <div class="cols-2">
      <div><h3>これまでにいただいたご支援</h3><ul class="dots">
        <li>モーター・インバータ、電池モジュールのご貸与</li>
        <li>CAD・解析ソフトのライセンス</li>
        <li>絶縁抵抗計・絶縁監視装置などの計測機器</li>
        <li>冷却系・高電圧安全などの技術指導</li></ul></div>
      <div><h3>ご支援いただいた皆様へ</h3><ul class="dots">
        <li>大会車両へのロゴステッカーの掲出（予定）</li>
        <li>本サイトの支援企業ページ・SNSでのご紹介</li>
        <li>活動報告書のお届け（<a href="${BASE}/report/files/report-06.pdf" target="_blank" rel="noopener">第6回の見本</a>）</li></ul></div>
    </div>
    <p class="more">ご相談は、下記のメールアドレスまでお願いいたします。<br><a href="mailto:takushokudaidennkijidousha@gmail.com">takushokudaidennkijidousha@<wbr>gmail.com</a></p>
  </section>
</div>`;
})();
