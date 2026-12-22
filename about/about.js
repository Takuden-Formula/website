/* ============================================================
   TAKUDEN — 「チーム紹介」ページの中身
   #about-root に描く。見た目は common/layout.css。
   ============================================================ */
(function () {
  "use strict";
  var BASE = document.currentScript.src.replace(/\/about\/about\.js.*$/, "");

  var ABOUT = {
    lead: "拓殖大学電気自動車同好会（TAKUDEN FORMULA）は、八王子国際キャンパスを拠点に、電気で走るフォーミュラカーを自分たちの手で設計・製作しているチームです。学生フォーミュラ日本大会2027への初参戦を目指し、企業の皆様のご支援をいただきながら、設計・解析・加工・電子回路・制御まで一台のマシンに取り組んでいます。",
    facts: [["活動開始", "1994年"], ["部員", "約15名"], ["活動日", "毎週水曜・金曜の4・5限"], ["目標", "学生フォーミュラ日本大会2027（EVクラス）初参戦"]],
    machineLead: "トヨタ東京自動車大学校様から譲り受けたスチールパイプフレームを土台に、2027年のルール（Formula SAE Rules 2027）に合わせて設計を進めています。",
    machine: [
      ["フレーム", "スチールパイプ・スペースフレーム（設計中 V4）"],
      ["モーター・インバータ", "株式会社デンソー様からご貸与の車載用モーター・インバータ"],
      ["電池", "トヨタ自動車様からご貸与のリチウムイオン電池モジュール8台を直列"],
      ["冷却", "アイシン様の電動ウォーターポンプによる水冷（設計中）"],
      ["制御", "車両制御装置（VCU）と電池監視装置（AMS）を自作し、CANで通信"],
      ["タイヤ", "14インチ"]
    ],
    teams: [
      ["機械", "フレーム・足回り・駆動系の設計。CADと強度解析で形を決め、溶接や加工まで自分たちで行います。"],
      ["電気・制御", "高電圧回路、電池の監視、車両の制御プログラム、CAN通信を担当します。"],
      ["広報・運営", "SNS・活動報告書・スポンサー対応・イベント出展など、チームの活動を社会へ伝えます。"]
    ],
    road: [
      ["2025年", "フレームの入手、モーター・インバータのご貸与"],
      ["2026年（現在）", "高電圧システムの構築、モーター回転試験"],
      ["2027年春", "車両の完成と初走行（シェイクダウン）が目標"],
      ["2027年8月", "学生フォーミュラ日本大会2027 初参戦"]
    ]
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function table(rows) {
    return '<table class="table"><tbody>' + rows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join("") + '</tbody></table>';
  }

  document.getElementById("about-root").innerHTML = `
<div class="wrap">
  <div class="page-head">
    <h1>チーム紹介</h1>
    <p class="lead">${esc(ABOUT.lead)}</p>
  </div>
  <section>
    <h2>概要</h2>
    ${table(ABOUT.facts)}
    <p class="more"><a href="${BASE}/what-s-fsaej/history/">沿革を見る</a></p>
  </section>
  <section>
    <h2>2027年大会に向けた車両</h2>
    <p class="intro">${esc(ABOUT.machineLead)}</p>
    ${table(ABOUT.machine)}
  </section>
  <section>
    <h2>チームの体制</h2>
    <ul class="cols-3">${ABOUT.teams.map(function (t) { return "<li><h3>" + esc(t[0]) + "</h3><p>" + esc(t[1]) + "</p></li>"; }).join("")}</ul>
  </section>
  <section>
    <h2>大会出場までの計画</h2>
    ${table(ABOUT.road)}
  </section>
  <section>
    <h2>部員を募集しています</h2>
    <p>学部・学年・経験は問いません。見学はいつでも歓迎です。</p>
    <p class="btns"><a class="btn btn-main" href="${BASE}/join-us/">部員募集・見学</a><a class="btn" href="${BASE}/sponsors/">支援企業・スポンサー募集</a></p>
  </section>
</div>`;
})();
