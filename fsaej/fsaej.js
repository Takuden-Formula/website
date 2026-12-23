/* ============================================================
   TAKUDEN — 「学生フォーミュラとは」ページの中身
   #fsaej-root に描く。見た目は common/layout.css。
   2027年大会の情報の出典: JSAE Competition News INFO2026005（2026/07/27）、
   大会規則・ローカルルール 第1版（2026/12/21 公開） https://www.jsae.or.jp/formula/fsaej/rule/
   ============================================================ */
(function () {
  "use strict";
  var BASE = document.currentScript.src.replace(/\/fsaej\/fsaej\.js.*$/, "");

  // [種目, 内容, 点数]
  var STATIC = [
    ["デザイン審査", "設計の考え方を現役エンジニアと議論", 150],
    ["コスト審査", "ネジ1本までの部品費と、量産を想定した作りやすさ", 100],
    ["プレゼンテーション", "仮想の投資家へ市場性とビジネスを提案", 75]
  ];
  var DYNAMIC = [
    ["アクセラレーション", "75m の加速", 100],
    ["スキッドパッド", "定常円旋回", 75],
    ["オートクロス", "1周の走行タイム", 125],
    ["エンデュランス", "約20km の耐久走行", 275],
    ["効率", "エネルギー効率", 100]
  ];

  function table(name, rows) {
    var sum = rows.reduce(function (a, r) { return a + r[2]; }, 0);
    return '<table class="table"><caption>' + name + '</caption><tbody>' + rows.map(function (r) {
      return '<tr><td><b>' + r[0] + '</b><small>' + r[1] + '</small></td><td class="num">' + r[2] + '点</td></tr>';
    }).join("") + '</tbody><tfoot><tr><th scope="row">合計</th><td class="num">' + sum + '点</td></tr></tfoot></table>';
  }

  document.getElementById("fsaej-root").innerHTML = `
<div class="wrap">
  <div class="page-head">
    <h1>学生フォーミュラとは</h1>
    <p class="lead">学生フォーミュラ日本大会（FSAEJ）は、公益社団法人自動車技術会が主催する大会です。学生が仮想の自動車メーカーの開発チームとなって小型のレーシングカーを企画・設計・製作し、走行性能だけでなく、設計の考え方・コスト・企画の説明も含めて審査を受けます。</p>
  </div>

  <!-- 自動車技術会の集合写真。切り抜かず、「(C) 2025 自動車技術会」の表記を必ず付ける（README「自動車技術会の写真・ロゴ」） -->
  <figure class="wide-photo">
    <img src="${BASE}/photos/fsaej2025-group.jpg" alt="学生フォーミュラ日本大会2025の集合写真。会場に並んだ各校の車両と、その後ろに集まった参加者" width="1600" height="1066">
    <figcaption>学生フォーミュラ日本大会2025の集合写真　<span class="nowrap">(C) 2025 自動車技術会</span></figcaption>
  </figure>

  <section>
    <h2>2027年の大会</h2>
    <table class="table"><tbody>
      <tr><th scope="row">大会名</th><td>学生フォーミュラ日本大会2027（第25回）</td></tr>
      <tr><th scope="row">会期</th><td>2027年8月23日（月）〜28日（土）</td></tr>
      <tr><th scope="row">会場</th><td>Aichi Sky Expo（愛知県国際展示場）</td></tr>
      <tr><th scope="row">主催</th><td>公益社団法人自動車技術会<a class="jsae-link" href="https://www.jsae.or.jp/" target="_blank" rel="noopener" aria-label="自動車技術会の公式サイト（新しいタブ）"><img class="jsae-logo" src="${BASE}/brand/jsae-logo.png" alt="自動車技術会（JSAE）のロゴ" width="480" height="195" loading="lazy"></a></td></tr>
      <tr><th scope="row">規則</th><td>大会規則・ローカルルールの第1版は2026年12月に公開されました。車両の技術規則は、Formula SAE Rules（2027年版は2026年9月公開）に日本大会のローカルルールを加えたものです。</td></tr>
    </tbody></table>
    <p class="more"><a href="https://www.jsae.or.jp/formula/" target="_blank" rel="noopener">大会公式サイト（自動車技術会）</a></p>
  </section>

  <section>
    <h2>審査の内容と配点</h2>
    <p class="intro">静的審査325点と動的審査675点の、合計1000点満点です。</p>
    <div class="cols-2">${table("静的審査", STATIC)}${table("動的審査", DYNAMIC)}</div>
  </section>

  <section>
    <h2>車検</h2>
    <p class="intro">走行する審査に進むには、車検（Technical Inspection）に合格する必要があります。どんなに速い車両でも、車検を通らなければ走れません。EVクラスでは、絶縁監視・遮断回路・チルト試験・レインテストなど、電気安全に関する項目も検査されます。</p>
  </section>

  <section>
    <h2>大会までの1年間</h2>
    <table class="table"><tbody>
      <tr><th scope="row">企画・設計</th><td>ターゲット市場を分析して車両コンセプトを決めます。CADで詳細設計を行い、強度などを解析で確かめます。</td></tr>
      <tr><th scope="row">製作・組み立て</th><td>部品の調達から加工、組み立てまで、チームで分担して設計を形にします。</td></tr>
      <tr><th scope="row">テスト・改良</th><td>実走行のデータを分析して問題点を洗い出し、大会に向けて調整します。</td></tr>
      <tr><th scope="row">大会（8月）</th><td>静的審査・車検・動的審査。1年間かけて作った車両で審査を受けます。</td></tr>
    </tbody></table>
  </section>

  <section>
    <h2>当会のEVクラスでの取り組み</h2>
    <div class="cols-2">
      <div><h3>高電圧システム</h3><p>ルールで上限 600V（直流）と定められた高電圧システムに、車載用のモーター・インバータと電池モジュールを使います。</p></div>
      <div><h3>安全設計</h3><p>絶縁監視装置（IMD）と遮断回路を備えます。電池モジュールの監視基板（BMS）が測った電圧・温度を、自作する監視装置（AMS）がまとめて見張り、異常があれば高電圧を遮断します。</p></div>
      <div><h3>エネルギーマネジメント</h3><p>電池モジュールのBMSで、セルごとの電圧と温度を監視しています。</p></div>
      <div><h3>2027年ルールへの対応</h3><p>2026年9月に公開された Formula SAE Rules 2027 を読み込み、フレーム・電池・高電圧回路の設計に反映しています。12月に公開された日本大会の規則も確認して進めます。</p></div>
    </div>
  </section>
</div>`;
})();
