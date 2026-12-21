/* ============================================================
   TAKUDEN — 全ページ共通の動き（背景スライドショー・スマホのメニュー）
   画像の一覧は <div class="tf-bg" data-images="a.jpg,b.jpg"> に書く（_build/build_pages.py が作る）。
   ============================================================ */
(function () {
  "use strict";

  // 背景のスライドショー：1枚目はすぐ、2枚目以降は順に読み込んで切り替える
  var bg = document.querySelector(".tf-bg");
  if (bg && bg.dataset.images) {
    var list = bg.dataset.images.split(",");
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var layers = list.map(function (src, i) {
      var s = document.createElement("span");
      if (i === 0) { s.style.backgroundImage = "url('" + src + "')"; s.className = "on"; }
      bg.appendChild(s);
      return s;
    });
    var shown = 0, pos = 0;   // shown: 今出ている画像、pos: 次に試す画像
    if (list.length > 1 && !still) {
      setInterval(function () {
        if (document.hidden) return;
        pos = (pos + 1) % list.length;
        var i = pos, el = layers[i];
        if (i === shown || el.dataset.bad) return;   // 読めなかった画像は飛ばす
        var show = function () {
          layers[shown].classList.remove("on");
          el.classList.add("on");
          shown = i;
        };
        if (el.style.backgroundImage) { show(); return; }
        var img = new Image();
        img.onload = function () { el.style.backgroundImage = "url('" + list[i] + "')"; show(); };
        img.onerror = function () { el.dataset.bad = "1"; };
        img.src = list[i];
      }, 6000);
    }
  }

  // スマホのメニュー開閉
  var nav = document.querySelector(".tf-nav");
  var btn = document.querySelector(".tf-menu-btn");
  if (nav && btn) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // お問い合わせのフォーム：入力をメールソフトの新規メールに入れて開く（サーバーへは送らない）
  var form = document.querySelector(".tf-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var f = form.elements;
      var body = "ご氏名：" + f.name.value + "\r\nメールアドレス：" + f.email.value + "\r\n\r\n" + f.message.value;
      var subject = encodeURIComponent("【ホームページからのお問い合わせ】" + f.name.value + " 様");
      var url = "mailto:" + form.dataset.to + "?subject=" + subject + "&body=" + encodeURIComponent(body);
      var msg = form.querySelector(".tf-sent");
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
