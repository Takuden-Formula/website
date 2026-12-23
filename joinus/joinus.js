/* ============================================================
   TAKUDEN — 「部員募集」ページの中身
   #joinus-root に描く。見た目は common/layout.css。
   ============================================================ */
(function () {
  "use strict";
  var BASE = document.currentScript.src.replace(/\/joinus\/joinus\.js.*$/, "");

  // 担当（班）。サークルの作業管理の班分けに合わせている
  var TEAMS = [
    ["機械", "フレームと足回りの設計・解析、CAD、溶接・加工。", "Fusion / SOLIDWORKS / Ansys"],
    ["回路", "高電圧回路、車両の制御、インバータとのCAN通信。", "Arduino / ESP32 / KiCad / LTspice"],
    ["バッテリー", "電池モジュールの監視と、充放電の試験。", "BMS / 計測"],
    ["広報", "SNS・ホームページ・文化祭の企画と展示。", "Instagram / X / Web"],
    ["渉外", "支援企業の皆様への連絡と、活動報告書づくり。", "報告書 / メール"]
  ];

  // メンバーの声（掲載時点の学年・担当）
  var VOICES = [
    ["S", "3年生 / 設計担当", "就活に役立つ、本気のガクチカ。", "あまり車に興味はなかったけど、入ってみたら貴重な経験の連続。実際に企業から「ガクチカ」として高く評価され、就活の大きな武器になりました。"],
    ["Y", "回路担当", "座学を超えた、実践の場。", "授業だけでは触れられない、リアルな技術を仲間と高め合えます。エンジニアとしての第一歩を踏み出し、将来のキャリアが明確に見えました。"],
    ["U", "4年生 / 前代表", "工学部なら、迷わずここへ。", "全員で一つを作り上げる大変さはありますが、その分やりがいと達成感は格別。工学部の学生には自信を持って入部をおすすめします！"],
    ["T", "3年生 / デザイン", "理想が現実になる感動。", "自分がデザインしたパーツが本物の形になる。実践的なCADを基礎から習得し、設計データが目の前に現れた時の達成感は格別です。"],
    ["Y", "カウル製作", "走らせるのは人間だろ。", "大会で本気の大人が泣く姿を見た。受け身の毎日はもう終わり。ここが、本気になれるラストチャンスです。"],
    ["S", "1年生 / 研修中", "失敗できるサークル。", "ここでは「失敗」が当たり前。その試行錯誤こそが成長。一からEVを作る中で、最高の仲間と出会えました。"]
  ];

  var PHOTOS = [
    ["welding.jpg", "部室での溶接作業"],
    ["breadboard.jpg", "新人教育｜マイコンでモーターを動かす入門"],
    ["kart-run.jpg", "学内でのEVカート走行"],
    ["ryoryo-logo.jpg", "紅陵祭2026の教室展示"]
  ];

  // 見学申し込みの Google フォーム（サークルの Google アカウントの「見学申し込みフォーム（公式サイト用）」）
  var FORM = "https://docs.google.com/forms/d/e/1FAIpQLSfQ1dg9RDwfw07W-tmxG_C-pPUy0jQPn0fGZfoN76AAF-VtQQ/viewform";

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  document.getElementById("joinus-root").innerHTML = `
<div class="wrap">
  <div class="page-head">
    <h1>部員募集・見学</h1>
    <p class="lead">拓殖大学電気自動車同好会では、電気で走るフォーミュラカーを設計から自分たちの手でつくっています。入部・見学は一年中受け付けています。「迷っているけど話は聞いてみたい」「新歓情報だけ確認したい」という方も歓迎です。</p>
    <p class="btns"><a class="btn btn-main" href="${FORM}" target="_blank" rel="noopener">見学を申し込む</a><a class="btn" href="https://lin.ee/PRW5jYj" target="_blank" rel="noopener">公式LINEで相談する</a><a class="btn" href="mailto:takushokudaidennkijidousha@gmail.com">メールで相談する</a></p>
  </div>

  <section>
    <h2>活動の概要</h2>
    <table class="table"><tbody>
      <tr><th scope="row">活動日</th><td>毎週水曜・金曜の4・5限<small>4限 15:45〜17:30、5限 17:40〜19:25</small></td></tr>
      <tr><th scope="row">部費</th><td>0円</td></tr>
      <tr><th scope="row">対象</th><td>学部・学年・経験は問いません</td></tr>
      <tr><th scope="row">入部・見学</th><td>通年で受付</td></tr>
    </tbody></table>
  </section>

  <section id="flow">
    <h2>入部までの流れ</h2>
    <ol class="cols-3 steps">
      <li><h3>連絡する</h3><p>見学は<a href="${FORM}" target="_blank" rel="noopener">申し込みフォーム</a>から。公式LINE・SNS・メールでも受け付けています。「話だけ聞きたい」も歓迎です。</p></li>
      <li><h3>見学に来る</h3><p>水曜・金曜の4・5限に活動しています。部室やガレージで、実際の作業を見てください。</p></li>
      <li><h3>入部する</h3><p>部費はかかりません。まずは先輩と一緒に、興味のある担当から始めます。</p></li>
    </ol>
  </section>

  <section id="teams">
    <h2>担当の分野</h2>
    <p class="intro">1台のEVをつくるには、機械も電気も、伝える力も必要です。担当は話し合って決め、いくつかを掛け持つこともできます。</p>
    <table class="table"><tbody>${TEAMS.map(function (t) { return '<tr><th scope="row">' + esc(t[0]) + '</th><td>' + esc(t[1]) + '<small>使うもの：' + esc(t[2]) + '</small></td></tr>'; }).join("")}</tbody></table>
  </section>

  <section>
    <h2>活動の様子</h2>
    <div class="photos">${PHOTOS.map(function (p) {
      return '<figure><a href="' + BASE + '/photos/' + p[0] + '" data-cap="' + esc(p[1]) + '"><img loading="lazy" src="' + BASE + '/photos/' + p[0] + '" alt="' + esc(p[1]) + '"></a><figcaption>' + esc(p[1]) + '</figcaption></figure>';
    }).join("")}</div>
    <p class="more"><a href="${BASE}/gallery/">活動写真をすべて見る</a></p>
  </section>

  <section id="voices">
    <h2>メンバーの声</h2>
    <div class="voices">${VOICES.map(function (v) {
      return '<div><h3>' + esc(v[2]) + '</h3><p>' + esc(v[3]) + '</p><p class="who">' + esc(v[0]) + 'さん（' + esc(v[1]) + '）</p></div>';
    }).join("")}</div>
    <p class="note more">学年・担当は掲載時点のものです。</p>
  </section>

  <section id="location">
    <h2>活動場所</h2>
    <p class="intro">八王子国際キャンパスの2か所で活動しています。</p>
    <div class="cols-2">
      <div><iframe class="map" src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d405.4452187313881!2d139.27681165840916!3d35.62544439401732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzXCsDM3JzMxLjYiTiAxMznCsDE2JzM3LjEiRQ!5e0!3m2!1sja!2sjp!4v1728866579633!5m2!1sja!2sjp" loading="lazy" allowfullscreen title="学生交流会館 422号室の地図"></iframe><h3>学生交流会館 422号室</h3><p>回路の設計、プログラミング、ミーティングなどを行う中心拠点です。</p></div>
      <div><iframe class="map" src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d405.4398862908851!2d139.27736145840913!3d35.62641669400266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzXCsDM3JzM1LjEiTiAxMznCsDE2JzM4LjUiRQ!5e0!3m2!1sja!2sjp!4v1728866657831!5m2!1sja!2sjp" loading="lazy" allowfullscreen title="実験実習工場横 倉庫の地図"></iframe><h3>実験実習工場横 倉庫</h3><p>マシンの組み立てや大型パーツの加工、走行に向けた準備などを行うガレージです。</p></div>
    </div>
  </section>

  <section>
    <h2>募集ポスター</h2>
    <div class="posters">
      <a href="${BASE}/assets/jimdo/joinus-1.jpg" data-cap="部員募集のポスター（1枚目）"><img src="${BASE}/assets/jimdo/joinus-1.jpg" alt="部員募集のポスター（1枚目）" width="1038" height="1431" loading="lazy"></a>
      <a href="${BASE}/assets/jimdo/joinus-2.jpg" data-cap="部員募集のポスター（2枚目）"><img src="${BASE}/assets/jimdo/joinus-2.jpg" alt="部員募集のポスター（2枚目）" width="1038" height="1431" loading="lazy"></a>
    </div>
  </section>

  <section id="contact">
    <h2>見学・入部の連絡先</h2>
    <table class="table"><tbody>
      <tr><th scope="row">見学の申し込み</th><td><a href="${FORM}" target="_blank" rel="noopener">見学申し込みフォーム（Google フォーム）</a><small>大学生の方は、大学のメールアドレスを入力してください。</small></td></tr>
      <tr><th scope="row">メール</th><td><a href="mailto:takushokudaidennkijidousha@gmail.com">takushokudaidennkijidousha@<wbr>gmail.com</a></td></tr>
    </tbody></table>
  </section>

  <section>
    <h2>公式SNS</h2>
    <ul class="sns" data-sns></ul>
  </section>
</div>`;
})();
