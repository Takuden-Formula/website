/* ============================================================
   TAKUDEN — 全ページ共通（アクセス解析・検索エンジン向けの情報）
   各ページの本体 JS（takuden.js・about.js など）が最初に読み込む。
   1ページで何度読まれても1回しか動かない。

   ■ アクセス解析を始めるには、下の GA_ID か CF_TOKEN を埋めて push するだけ。
     - GA_ID   : Google アナリティクス 4 の測定 ID（"G-" で始まる）
     - CF_TOKEN: Cloudflare Web Analytics のトークン（任意。GA4 と併用してもよい）
     空のあいだは何も送らない。localhost・プレビューでも送らない。
   ============================================================ */
(function () {
  "use strict";
  if (window.__takudenSite) return;
  window.__takudenSite = true;

  var GA_ID = "G-F4RCFRQ251";  // GA4「TAKUDEN FORMULA ＞ 公式サイト」（2026-12-21 作成）
  var CF_TOKEN = "";  // 例: "0123456789abcdef0123456789abcdef"

  var host = location.hostname;
  var isLocal = location.protocol === "file:" || host === "localhost" || host === "127.0.0.1" || host === "";
  // Jimdo の編集画面（cms.e.jimdo.com など）は数えない
  // （編集画面はサイトを iframe で表示する。ログイン中は jimdoData.cstok にトークンが入る）
  var inFrame = false;
  try { inFrame = window.top !== window.self; } catch (e) { inFrame = true; }
  var loggedIn = !!(window.jimdoData && window.jimdoData.cstok);
  // 各フォルダの preview.html（確認用）は数えない
  var isPreview = /\/preview\.html$/.test(location.pathname);
  var isEditor = isPreview || inFrame || loggedIn || (/(^|\.)jimdo\.com$/.test(host) && !/jimdofree\.com$/.test(host));

  function add(attrs) {
    var s = document.createElement("script");
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) s.setAttribute(k, attrs[k]);
    document.head.appendChild(s);
    return s;
  }

  /* ---------------- アクセス解析 ---------------- */
  if (!isLocal && !isEditor) {
    if (/^G-[A-Z0-9]+$/.test(GA_ID)) {
      add({ async: "", src: "https://www.googletagmanager.com/gtag/js?id=" + GA_ID });
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", GA_ID); // GA4 は IP を常に匿名化する
    }
    if (/^[0-9a-f]{32}$/.test(CF_TOKEN)) {
      add({ defer: "", src: "https://static.cloudflareinsights.com/beacon.min.js", "data-cf-beacon": JSON.stringify({ token: CF_TOKEN }) });
    }
  }

  /* ---------------- 検索エンジン向けの団体情報（トップページだけ） ---------------- */
  var path = location.pathname.replace(/index\.html$/, "");
  var isTop = path === "/" || /\/website\/$/.test(path) || /\/jimdo-top\/$/.test(location.pathname);
  if (isTop && !document.getElementById("takuden-ld")) {
    var ld = {
      "@context": "https://schema.org",
      "@type": "SportsTeam",
      "name": "拓殖大学電気自動車同好会",
      "alternateName": ["TAKUDEN FORMULA", "Takuden Formula", "TAKUDEN"],
      "sport": "学生フォーミュラ（EVクラス）",
      "url": location.origin + path,
      "logo": "https://takuden-formula.github.io/website/brand/logo.png",
      "description": "拓殖大学電気自動車同好会（TAKUDEN FORMULA）は、八王子国際キャンパスを拠点に電気で走るフォーミュラカーを設計・製作し、学生フォーミュラ日本大会2027（EVクラス）への初参戦を目指す学生チームです。",
      "memberOf": { "@type": "CollegeOrUniversity", "name": "拓殖大学" },
      "location": { "@type": "Place", "name": "拓殖大学 八王子国際キャンパス", "address": { "@type": "PostalAddress", "addressLocality": "八王子市", "addressRegion": "東京都", "addressCountry": "JP" } }
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.id = "takuden-ld";
    s.text = JSON.stringify(ld);
    document.head.appendChild(s);
  }
})();
