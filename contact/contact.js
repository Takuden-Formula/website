/* ============================================================
   TAKUDEN — 「お問い合わせ」（SNS・メールの表）ページの中身
   #contact-root に描く。見た目は common/layout.css。
   ============================================================ */
(function () {
  "use strict";
  var BASE = document.currentScript.src.replace(/\/contact\/contact\.js.*$/, "");

  document.getElementById("contact-root").innerHTML = `
<table class="table sns"><tbody>
  <tr><th scope="row">メール</th><td><a href="mailto:takushokudaidennkijidousha@gmail.com">takushokudaidennkijidousha@<wbr>gmail.com</a></td></tr>
  <tr><th scope="row">Instagram</th><td><a href="https://www.instagram.com/takudai_ev/" target="_blank" rel="noopener">@takudai_ev</a></td></tr>
  <tr><th scope="row">X</th><td><a href="https://x.com/takudai_ev" target="_blank" rel="noopener">@takudai_ev</a></td></tr>
  <tr><th scope="row">公式LINE</th><td><a href="https://lin.ee/PRW5jYj" target="_blank" rel="noopener">友だち追加</a><img src="${BASE}/assets/jimdo/ibd212acac6884a45.png" alt="公式LINEの友だち追加用QRコード" loading="lazy"></td></tr>
</tbody></table>`;
})();
