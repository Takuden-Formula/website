/* ============================================================
   TAKUDEN — 全ページ共通の動き（スマホのメニュー・写真の拡大・お問い合わせフォーム）
   ============================================================ */
(function () {
  "use strict";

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
