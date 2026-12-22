/* ============================================================
   TAKUDEN — 全ページ共通の動き（公式SNS の枠・スマホのメニュー・横に流れる写真・写真の拡大・お問い合わせフォーム）
   ============================================================ */
(function () {
  "use strict";

  // 公式SNS の枠：<ul data-sns></ul> と書いた場所に並べる。アカウントを変えるときはここだけ直す
  // [種類（色分け）, URL, 名前, 帯の文字, 右上のロゴ（無ければ ""）, 真ん中の画像, 画像の説明]
  var BASE = document.currentScript.src.replace(/\/common\/layout\.js.*$/, "");
  var SNS = [
    ["instagram", "https://www.instagram.com/takudai_ev/", "Instagram", "@takudai_ev", "assets/jimdo/ie05babe034ac5fba.png", "brand/mark.png", ""],
    ["x", "https://x.com/takudai_ev", "X", "@takudai_ev", "assets/jimdo/i9713588295e7af31.png", "brand/mark.png", ""],
    ["line", "https://lin.ee/PRW5jYj", "公式LINE", "友だち追加", "", "assets/jimdo/ibd212acac6884a45.png", "友だち追加用QRコード"]
  ];
  document.querySelectorAll("[data-sns]").forEach(function (ul) {
    ul.innerHTML = SNS.map(function (s) {
      return '<li class="' + s[0] + '"><a href="' + s[1] + '" target="_blank" rel="noopener">' +
        (s[4] ? '<img class="service" src="' + BASE + "/" + s[4] + '" alt="">' : "") +
        '<span class="face"><img src="' + BASE + "/" + s[5] + '" alt="' + s[6] + '"></span>' +
        "<b>" + s[2] + '</b><span class="band">' + s[3] + "</span></a></li>";
    }).join("");
  });

  // スマホのメニュー開閉
  var nav = document.querySelector(".site-nav");
  var btn = document.querySelector(".menu-btn");
  if (nav && btn) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "閉じる" : "メニュー";
    });
  }

  // 横に流れる写真：<div class="slides"> に img を並べる。5秒ごとに次へ進み、指でもボタンでも動かせる
  var slides = document.querySelector(".slides");
  if (slides && slides.children.length > 1) {
    var pics = Array.prototype.slice.call(slides.children), n = pics.length;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var playing = !still, timer = 0, at = 0;
    // 最後から最初へも同じ向きに流れるよう、末尾に1枚目の写しを置き、流れ終わったら本物へ戻す
    var copy = pics[0].cloneNode();
    copy.alt = ""; copy.setAttribute("aria-hidden", "true");
    slides.appendChild(copy);
    var bar = document.createElement("div");
    bar.className = "wrap slides-bar";
    // ボタンは音楽プレーヤーと同じ記号（前へ・一時停止／再生・次へ）。読み上げ用の名前は setIcon で付ける
    bar.innerHTML = '<p></p><button type="button"></button><button type="button"></button><button type="button"></button>';
    slides.parentNode.appendChild(bar);
    var text = bar.querySelector("p"), bs = bar.querySelectorAll("button");
    var ICON = {
      prev: "M6 5h2.5v14H6zM19 5v14L9.5 12z", next: "M15.5 5H18v14h-2.5zM5 5v14l9.5-7z",
      stop: "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z", play: "M7 4.5v15L19.5 12z"
    };
    var setIcon = function (b, icon, name) {
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICON[icon] + '"/></svg>';
      b.setAttribute("aria-label", name);
      b.title = name;
    };
    setIcon(bs[0], "prev", "前の写真");
    setIcon(bs[2], "next", "次の写真");
    var jump = function (i) { slides.scrollTo({ left: i * slides.clientWidth, behavior: "instant" }); };
    var label = function () { text.textContent = pics[at % n].alt + "（" + (at % n + 1) + "/" + n + "）"; };
    var move = function (d) {
      if (d > 0 && at === n) { at = 0; jump(0); }
      if (d < 0 && at === 0) { at = n; jump(n); }
      at += d;
      // 前後の写真を先に読み込んでおく
      [at - 1, at, at + 1].forEach(function (i) { pics[(i + n) % n].loading = "eager"; });
      slides.scrollTo({ left: at * slides.clientWidth, behavior: still ? "instant" : "smooth" });
      label();
    };
    var restart = function () {
      clearInterval(timer);
      if (playing) timer = setInterval(function () { if (!document.hidden && !document.querySelector("dialog[open]")) move(1); }, 5000);
      setIcon(bs[1], playing ? "stop" : "play", playing ? "止める" : "自動で流す");
    };
    bs[0].addEventListener("click", function () { move(-1); restart(); });
    bs[1].addEventListener("click", function () { playing = !playing; restart(); });
    bs[2].addEventListener("click", function () { move(1); restart(); });
    // 動きが止まったところで、今の写真を数え直す（指やトラックパッドで動かしたときも合う）。指が触れている間は待つ
    var settle = 0, touching = false, width = slides.clientWidth;
    var recount = function () {
      clearTimeout(settle);
      settle = setTimeout(function () {
        if (touching) return;
        at = Math.round(slides.scrollLeft / slides.clientWidth);
        if (at === n) { at = 0; jump(0); }
        label();
      }, 150);
    };
    slides.addEventListener("scroll", recount, { passive: true });
    slides.addEventListener("touchstart", function () { touching = true; clearInterval(timer); }, { passive: true });
    ["touchend", "touchcancel"].forEach(function (ev) {
      slides.addEventListener(ev, function () { touching = false; recount(); restart(); }, { passive: true });
    });
    slides.addEventListener("wheel", function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) restart(); }, { passive: true });
    slides.addEventListener("keydown", restart);
    // スマホはアドレスバーの出入りでも resize が起きるので、幅が変わったときだけ合わせる
    window.addEventListener("resize", function () {
      if (slides.clientWidth === width) return;
      width = slides.clientWidth; jump(at);
    });
    pics[1].loading = "eager";
    label(); restart();
  }

  // 写真の拡大表示：<a href="画像" data-cap="説明"> を押すと開く（dialog が使えないブラウザは画像をそのまま開く）
  var links = Array.prototype.slice.call(document.querySelectorAll("main a[data-cap]"));
  if (links.length && window.HTMLDialogElement) {
    var box = document.createElement("dialog");
    box.className = "viewer";
    box.setAttribute("aria-label", "写真の拡大表示");
    box.innerHTML = '<img alt=""><div class="viewer-bar"><p></p><button type="button" data-go="-1">前の写真</button><button type="button" data-go="1">次の写真</button><button type="button" data-close>閉じる</button></div>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), cap = box.querySelector("p"), cur = 0;
    var show = function (i) {
      cur = (i + links.length) % links.length;
      var a = links[cur];
      img.src = a.href;
      img.alt = a.querySelector("img").alt;
      cap.textContent = a.getAttribute("data-cap");
    };
    links.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;   // 別タブで開く操作はそのまま
        e.preventDefault(); show(i); box.showModal();
      });
    });
    box.addEventListener("click", function (e) {
      var go = e.target.getAttribute("data-go");
      if (go) show(cur + Number(go));
      else if (e.target === box || e.target.hasAttribute("data-close")) box.close();
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  // 「#g-2025」のような行き先は中身を描いたあとにできるので、読み込み時にもう一度合わせる
  if (location.hash.length > 1) {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }

  // お問い合わせのフォーム：入力をメールソフトの新規メールに入れて開く（サーバーへは送らない）
  var form = document.querySelector(".form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var f = form.elements;
      var body = "ご氏名：" + f.name.value + "\r\nメールアドレス：" + f.email.value + "\r\n\r\n" + f.message.value;
      var subject = encodeURIComponent("【ホームページからのお問い合わせ】" + f.name.value + " 様");
      var url = "mailto:" + form.dataset.to + "?subject=" + subject + "&body=" + encodeURIComponent(body);
      var msg = form.querySelector(".sent");
      var say = function (text) { if (msg) { msg.hidden = false; msg.textContent = text; } };
      var NOTE = "メールソフトが開かないときは、上のアドレスへ直接メールをお送りください（メールを送るまでお問い合わせは届きません）。";
      if (url.length <= 1800) { say(NOTE); location.href = url; return; }
      // 長すぎるとメールソフトが開けないので、本文をクリップボードに写して貼り付けてもらう
      var tooLong = "内容が長いため自動でメールを作れませんでした。お手数ですが、入力した内容をコピーして上のアドレスへ直接お送りください。";
      if (!navigator.clipboard) { say(tooLong); return; }
      navigator.clipboard.writeText(body).then(function () {
        say("内容が長いため、本文をコピーしました。開いたメールに貼り付けて送信してください。" + NOTE);
        location.href = "mailto:" + form.dataset.to + "?subject=" + subject + "&body=" +
          encodeURIComponent("（お問い合わせ内容をここに貼り付けてください）");
      }, function () { say(tooLong); });
    });
  }
})();
