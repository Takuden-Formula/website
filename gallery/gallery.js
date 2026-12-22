/* ============================================================
   TAKUDEN — 「活動写真」ページの中身
   #gallery-root に描く。見た目は common/layout.css。
   写真を足すとき: 新しい写真は photos/ に置いて NEW の先頭に [ファイル名, 説明, 年] を足す。
   以前の写真は YEARS（assets/jimdo/ にある画像と説明）。拡大表示は common/layout.js。
   ============================================================ */
(function () {
  "use strict";
  var BASE = document.currentScript.src.replace(/\/gallery\/gallery\.js.*$/, "");

  // 2026年に追加した写真（photos/ に置いたもの）。[ファイル名, キャプション, 年]
  var NEW = [
    [
      "daily-harness.jpg",
      "部室での作業｜高電圧ケーブルの配線（2026年12月）",
      "2026"
    ],
    [
      "daily-frame1.jpg",
      "部室での作業｜車体フレームの組み立て（2026年12月）",
      "2026"
    ],
    [
      "daily-frame2.jpg",
      "部室での作業｜車体フレームまわりの作業（2026年12月）",
      "2026"
    ],
    [
      "daily-team.jpg",
      "部室にて｜車体と部員（2026年12月）",
      "2026"
    ],
    [
      "daily-soldering.jpg",
      "新人教育｜はんだ付けの練習（2026年6月）",
      "2026"
    ],
    [
      "erk-rd4.jpg",
      "ERK Cup 第4戦（栃木）｜L1クラス2位に入った #54 のカート（2026年12月）",
      "2026"
    ],
    [
      "evfes-course.jpg",
      "日本EVフェスティバル2026（横浜・日本大通り）｜会場の電気カート",
      "2026"
    ],
    [
      "evfes-night.jpg",
      "日本EVフェスティバル2026｜夕暮れの神奈川県庁前の展示",
      "2026"
    ],
    [
      "tester.jpg",
      "三和電気計器様のデジタルマルチメータで電圧を測定（2026年11月）",
      "2026"
    ],
    [
      "venue.jpg",
      "学生フォーミュラ日本大会の会場 Aichi Sky Expo（2026年8月、学生スタッフとして参加）",
      "2026"
    ],
    [
      "course.jpg",
      "大会の動的審査コース。2027年はここを走ることが目標",
      "2026"
    ],
    [
      "ryoryo-logo.jpg",
      "紅陵祭2026｜新しいチームロゴを掲げた教室展示",
      "2026"
    ],
    [
      "gear-kit.jpg",
      "紅陵祭2026｜3Dプリンタで作った遊星歯車キーホルダーの組み立て体験",
      "2026"
    ],
    [
      "exhibit.jpg",
      "紅陵祭2026｜フレーム模型と部品の展示",
      "2026"
    ],
    [
      "noload-test.jpg",
      "モーター・インバータの無負荷回転試験（2026年10月）",
      "2026"
    ],
    [
      "hv-cable.jpg",
      "モーター試験で使う高電圧ケーブル（2026年10月）",
      "2026"
    ],
    [
      "erk-kart.jpg",
      "ERK Cup 第3戦（本庄）｜チーム #54 のカート",
      "2026"
    ],
    [
      "kart-run.jpg",
      "学内でのEVカート走行（2026年）",
      "2026"
    ],
    [
      "kart-54.jpg",
      "学内でのEVカート走行（2026年）",
      "2026"
    ],
    [
      "welding.jpg",
      "部室での溶接作業",
      "2026"
    ],
    [
      "rc-car.jpg",
      "高尾祭2026｜自作ラジコンの操作体験",
      "2026"
    ],
    [
      "breadboard.jpg",
      "新人教育｜マイコンでモーターを動かす入門",
      "2026"
    ]
  ];

  // 以前の写真（年ごと）。[画像, 説明]
  var YEARS = [{"y": "2026", "items": [["assets/jimdo/i7055fbb182da7b7e.jpg", ""], ["assets/jimdo/ieecf2ddee05849aa.jpg", ""], ["assets/jimdo/ifd454fa454e79cac.jpg", ""], ["assets/jimdo/ibb0c085cd140ae91.jpg", ""], ["assets/jimdo/i2ca10b218ff5cfa2.jpg", ""], ["assets/jimdo/ic5b575b5bf5fb15f.jpg", ""], ["assets/jimdo/i55a1cdc3581a5b5a.jpg", ""], ["assets/jimdo/i7cf2a5f3ca546fd5.jpg", ""], ["assets/jimdo/ic70ea485000c65b0.jpg", ""], ["assets/jimdo/ic93d0e152cb9833e.jpg", ""], ["assets/jimdo/i352a173732a64b5d.jpg", ""], ["assets/jimdo/i77c9cef33f747801.jpg", ""], ["assets/jimdo/i5014276232c9d180.jpg", ""], ["assets/jimdo/i57238be64347f2de.jpg", ""], ["assets/jimdo/i347e347a4fc480f9.jpg", ""]]}, {"y": "2025", "items": [["assets/jimdo/i39267aacc5cf642f.jpg", ""], ["assets/jimdo/i27c308387c0b9815.jpg", ""], ["assets/jimdo/i07bff8daf9249fe2.jpg", ""], ["assets/jimdo/i28773fc6927f9c29.jpg", ""], ["assets/jimdo/i2f87cd07f2480fc6.jpg", ""], ["assets/jimdo/i24db6b86a01faa96.jpg", "ホームページの更新中です！"], ["assets/jimdo/i17bdb36bf0eb381b.png", ""], ["assets/jimdo/iff6cb6ea6b607575.jpg", ""], ["assets/jimdo/i0236fbf9c3ac0c01.jpg", ""], ["assets/jimdo/i8e2996a6b094235e.jpg", ""], ["assets/jimdo/i769ddf6cb25e6b6a.jpg", "紅陵祭に向けて準備中です！"], ["assets/jimdo/i6c319012196b6805.jpg", ""], ["assets/jimdo/i8a40fabbd8872159.jpg", "学生フォーミュラに学生スタッフとして参加しました！"], ["assets/jimdo/i1912f0e867a42b4a.jpg", "動的審査も見学しました！"], ["assets/jimdo/iad09bd2dde930ebf.jpg", "学生フォーミュラ2025に見学しました！"], ["assets/jimdo/iccc146649565aa42.jpg", "トヨタ東京自動車大学校様からシャシーをゆずっていただきました！"], ["assets/jimdo/i89b009d85d7d19c2.png", "デンソー様の本社を見学させていただきました！"], ["assets/jimdo/i2a2ba55c8dfdcd19.jpg", "EV模擬車検会を見学しました！"], ["assets/jimdo/i128c5c5b0f5d12d5.jpg", "東京大学フォーミュラファクトリーUTFFの製作環境を見学させていただきました！"], ["assets/jimdo/iabe0fb4556b89480.jpg", "高尾祭（文化祭）の準備中です！"], ["assets/jimdo/i35468ad39efd65bb.jpg", ""], ["assets/jimdo/i7252419ab623f34f.jpg", "人とくるまのテクノロジー展に行きました！"], ["assets/jimdo/i7714f11854daee60.jpg", "あいにくの雨でしたが、新歓ロードやってました！"], ["assets/jimdo/ie394ad94d134cd01.jpg", ""]]}, {"y": "2024", "items": [["assets/jimdo/id5f23b6cdeeb15f3.jpg", "電動バイクを修理中です！"], ["assets/jimdo/i6250365824599cb3.jpg", "電動バイクのライトテストです！"], ["assets/jimdo/i1962c6c6c4ae73cb.jpg", "トヨタ東京自動車大学校を見学させていただきました！"], ["assets/jimdo/ia53da6b245e19f6f.jpg", "日産回路講座に参加しました！"], ["assets/jimdo/i739c5ca7c50e8ff1.jpg", "日本EVフェスティバルにてスーパーセブンを展示しました！"], ["assets/jimdo/i08bdac822ac9061f.jpg", "移動準備中です！"], ["assets/jimdo/i50896103408c0a69.jpg", "氷上電気カート競技会 ERK on ICEのお手伝いをしました！"], ["assets/jimdo/i974ef2fc370f343e.jpg", "勉強会を行いました！"], ["assets/jimdo/i6ccb74dcc951d068.jpg", "ねじの整理中！"], ["assets/jimdo/i9eed928a1002444e.jpg", "サスペンション周り"], ["assets/jimdo/i3f692b942fe7e34c.jpg", "スーパーセブンを用いて勉強会をしました！"], ["assets/jimdo/iaac8966d81f4cec2.jpg", "倉庫の整理をしました！"], ["assets/jimdo/i3c9e7b193438953b.jpg", "新歓ロードやってます～"]]}, {"y": "2023", "items": [["assets/jimdo/i6d6f3bf26dc1242c.jpg", "ERKカートです！"], ["assets/jimdo/i75e45e557ccb3e64.jpg", ""], ["assets/jimdo/i389774e632c21a11.jpg", ""], ["assets/jimdo/i1b181b7fec5c7c11.jpg", "会室です！会議や設計などを行います！"], ["assets/jimdo/i870bdefc826eb9d3.jpg", "鉛バッテリーを充電中です！"], ["assets/jimdo/ie86418e6463c9e5a.jpg", "我々の倉庫です！"]]}];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var map = {};
  YEARS.forEach(function (y) { map[y.y] = y.items.map(function (it) { return { src: BASE + "/" + it[0], cap: it[1] }; }); });
  NEW.slice().reverse().forEach(function (n) { (map[n[2]] = map[n[2]] || []).unshift({ src: BASE + "/photos/" + n[0], cap: n[1] }); });
  var years = Object.keys(map).sort().reverse();

  document.getElementById("gallery-root").innerHTML = `
<div class="wrap">
  <div class="page-head">
    <h1>活動写真</h1>
    <p class="lead">設計・製作、大会やレース、文化祭、企業の皆様との交流など、2023年からの活動の写真です。写真を押すと大きく表示します。</p>
    <nav class="years" aria-label="年で選ぶ">${years.map(function (y) { return '<a href="#g-' + y + '">' + y + "年（" + map[y].length + "枚）</a>"; }).join("")}</nav>
  </div>
  ${years.map(function (y) {
    return '<section id="g-' + y + '"><h2>' + y + '年</h2><div class="photos">' + map[y].map(function (it, i) {
      return '<figure><a href="' + esc(it.src) + '" data-cap="' + esc(it.cap) + '"><img loading="lazy" src="' + esc(it.src) + '" alt="' + esc(it.cap || y + "年の活動写真 " + (i + 1)) + '"></a>' +
        (it.cap ? "<figcaption>" + esc(it.cap) + "</figcaption>" : "") + "</figure>";
    }).join("") + "</div></section>";
  }).join("")}
</div>`;
})();
