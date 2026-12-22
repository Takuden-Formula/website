/* ============================================================
   TAKUDEN — 「お問い合わせ」（メールと公式SNS）ページの中身
   #contact-root に描く。見た目は common/layout.css、SNS の枠は common/layout.js。
   ============================================================ */
(function () {
  "use strict";

  document.getElementById("contact-root").innerHTML = `
<table class="table"><tbody>
  <tr><th scope="row">メール</th><td><a href="mailto:takushokudaidennkijidousha@gmail.com">takushokudaidennkijidousha@<wbr>gmail.com</a></td></tr>
</tbody></table>
<ul class="sns" data-sns></ul>`;
})();
