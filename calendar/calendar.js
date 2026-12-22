/* ============================================================
   TAKUDEN — 活動カレンダー（トップに表示）
   どのページでも <div id="calendar-root"></div> があればそこに描画する。
   トップでは jimdo-top/takuden.js がこのファイルを読み込む。

   予定の足し方:
     ・毎週の定例活動 → WEEKLY を編集（休みの日は skip に "YYYY-MM-DD" を足す）
     ・単発の予定     → EVENTS に1件足す
       { date: "2026-11-12",        // 必須 YYYY-MM-DD
         end:  "2026-11-13",        // 任意 複数日のとき最終日
         type: "event",             // activity=活動日 / test=走行・試験 / event=イベント / race=大会 / other=その他
         title: "〇〇に出展",        // 必須
         time: "10:00〜16:00",      // 任意
         place: "八王子国際キャンパス", // 任意
         note: "" }                 // 任意
   ============================================================ */
(function () {
  "use strict";

  /* 毎週の定例活動（Join Us ページの「活動時間」と合わせる） */
  var WEEKLY = {
    days: [3, 5],                 // 0=日 1=月 … 3=水 5=金
    from: "2026-11-04",
    until: "2027-08-31",          // 年度ごとに延ばし、skip（祝日・年末年始）も足す
    // 休みにする日 "YYYY-MM-DD"（水・金の祝日・年末年始。大会の会期中は自動で出さない）
    skip: ["2026-12-25", "2026-12-30", "2027-01-01", "2027-01-06", "2027-05-05", "2027-08-11"],
    title: "定例活動",
    time: "4・5限",
    place: "学生交流会館 422号室・実験実習工場横 倉庫",
    note: "見学はいつでも歓迎です。祝日・長期休業中は変わることがあります。"
  };

  /* 単発の予定（日付順でなくてよい） */
  var EVENTS = [
    { date: "2027-08-23", end: "2027-08-28", type: "race", title: "学生フォーミュラ日本大会2027", place: "Aichi Sky Expo（愛知県国際展示場）", note: "初参戦を目指しています。" }
  ];

  var TYPES = {
    activity: { label: "活動日", color: "#C2410C" },
    test:     { label: "走行・試験", color: "#2563EB" },
    event:    { label: "イベント", color: "#15803D" },
    race:     { label: "大会", color: "#222222" },
    other:    { label: "その他", color: "#64748B" }
  };

  var SVG = {
    left:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'
  };

  var HTML = `
<div id="tkcal">
  <div class="c-wrap">
    <div class="c-body">
      <div class="c-card">
        <div class="c-bar">
          <button type="button" class="c-nav" data-cal="prev" aria-label="前の月">${SVG.left}</button>
          <h3 class="c-month" aria-live="polite"></h3>
          <button type="button" class="c-nav" data-cal="next" aria-label="次の月">${SVG.right}</button>
          <button type="button" class="c-today" data-cal="today">今月</button>
        </div>
        <div class="c-week" aria-hidden="true"><span class="c-sun">日</span><span>月</span><span>火</span><span>水</span><span>木</span><span>金</span><span class="c-sat">土</span></div>
        <div class="c-grid"></div>
        <div class="c-legend"></div>
      </div>
      <aside class="c-side">
        <div class="c-weekly"></div>
        <h3 class="c-side-title"></h3>
        <ul class="c-list"></ul>
      </aside>
    </div>
  </div>
</div>`;

  var CSS = `
#tkcal .c-wrap{max-width:none;}
#tkcal svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;display:block;}
#tkcal .c-body{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:40px;align-items:start;}
#tkcal .c-bar{display:flex;align-items:center;gap:8px;margin-bottom:12px;}
#tkcal .c-month{flex:1;font-variant-numeric:tabular-nums;}
#tkcal .c-nav,#tkcal .c-today{font:inherit;font-size:14px;cursor:pointer;height:38px;min-width:38px;padding:0 10px;border:1px solid #888;background:#fff;color:#222;display:inline-flex;align-items:center;justify-content:center;}
#tkcal .c-nav:hover,#tkcal .c-today:hover{background:#f5f5f2;}
#tkcal .c-nav[data-cal=prev]{order:1;}#tkcal .c-today{order:2;}#tkcal .c-nav[data-cal=next]{order:3;}
#tkcal .c-week,#tkcal .c-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));}
#tkcal .c-week span{padding-bottom:4px;text-align:center;font-size:13px;color:#555;}
#tkcal .c-grid{border-top:1px solid #d6d6d2;border-left:1px solid #d6d6d2;}
#tkcal .c-day{font:inherit;position:relative;min-width:0;min-height:68px;padding:5px;border:0;border-right:1px solid #d6d6d2;border-bottom:1px solid #d6d6d2;border-radius:0;background:#fff;color:#222;text-align:left;display:flex;flex-direction:column;gap:3px;cursor:default;}
#tkcal .c-sun{color:#b3261e;}
#tkcal .c-sat{color:#1f5fa8;}
#tkcal .c-day.c-out{background:#f8f8f6;color:#8a8a86;}
#tkcal .c-day.c-out .c-chip{opacity:.5;}
#tkcal .c-day.c-has{cursor:pointer;}
#tkcal .c-day.c-has:hover{background:#f5f5f2;}
#tkcal .c-day.c-sel{box-shadow:inset 0 0 0 2px #222;}
#tkcal .c-day:focus-visible{outline-offset:-2px;}
#tkcal .c-d{font-size:14px;line-height:22px;min-width:22px;align-self:flex-start;text-align:center;font-variant-numeric:tabular-nums;}
#tkcal .c-day.c-is-today .c-d{background:#222;color:#fff;font-weight:700;}
#tkcal .c-chips{display:flex;flex-direction:column;gap:2px;min-width:0;}
#tkcal .c-chip{font-size:12px;line-height:1.5;padding:0 4px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
#tkcal .c-chip.c-weekly-chip{background:#fbe3d1;color:#6b2c00;}
#tkcal .c-more{font-size:12px;color:#555;}
#tkcal .c-legend{display:flex;flex-wrap:wrap;gap:4px 18px;margin-top:10px;font-size:14px;color:#555;}
#tkcal .c-legend i{display:inline-block;width:12px;height:12px;margin-right:6px;vertical-align:-1px;}
#tkcal .c-weekly{margin-bottom:28px;}
#tkcal .c-weekly b,#tkcal .c-weekly span{display:block;}
#tkcal .c-weekly span{font-size:15px;}
#tkcal .c-side-title{padding-bottom:6px;border-bottom:1px solid #d6d6d2;}
#tkcal .c-list li{padding:12px 0;border-bottom:1px solid #d6d6d2;}
#tkcal .c-li-title{display:block;font-weight:700;}
#tkcal .c-li-meta{display:block;font-size:15px;}
@media (max-width:860px){#tkcal .c-body{grid-template-columns:1fr;gap:28px;}}
@media (max-width:600px){
  #tkcal .c-chip,#tkcal .c-more{display:none;}
  #tkcal .c-day{min-height:50px;align-items:center;}
  #tkcal .c-d{align-self:center;}
  #tkcal .c-day.c-has::after{content:"";width:16px;height:4px;background:var(--c-dot);}
}`;

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function key(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parse(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || "").trim());
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? d : null;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var WD = ["日", "月", "火", "水", "木", "金", "土"];

  function build() {
    var mount = document.getElementById("calendar-root");
    if (!mount || mount.__tkcal) return;
    mount.__tkcal = true;
    if (!document.querySelector("style[data-tkcal]")) {
      var st = document.createElement("style");
      st.setAttribute("data-tkcal", "1");
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    mount.innerHTML = HTML;
    run(mount.querySelector("#tkcal"));
  }

  function run(box) {
    var grid = box.querySelector(".c-grid");
    var month = box.querySelector(".c-month");
    var list = box.querySelector(".c-list");
    var sideTitle = box.querySelector(".c-side-title");

    /* 単発の予定を日付ごとに展開（複数日は最大62日） */
    var items = [], byDay = {};
    EVENTS.forEach(function (e) {
      var s = parse(e && e.date); if (!s || !e.title) return;
      var en = parse(e.end) || s; if (en < s) en = s;
      var it = { s: s, e: en, type: TYPES[e.type] ? e.type : "other", title: e.title, time: e.time, place: e.place, note: e.note };
      items.push(it);
      for (var d = new Date(s), n = 0; d <= en && n < 62; d.setDate(d.getDate() + 1), n++) {
        (byDay[key(d)] = byDay[key(d)] || []).push(it);
      }
    });
    items.sort(function (a, b) { return a.s - b.s; });

    /* 定例活動 */
    var wFrom = parse(WEEKLY.from), wUntil = parse(WEEKLY.until), wSkip = {};
    (WEEKLY.skip || []).forEach(function (s) { wSkip[s] = true; });
    function isWeekly(d) {
      if (!WEEKLY.days || WEEKLY.days.indexOf(d.getDay()) < 0) return false;
      if (wFrom && d < wFrom) return false;
      if (wUntil && d > wUntil) return false;
      if (wSkip[key(d)]) return false;
      return !(byDay[key(d)] || []).some(function (e) { return e.type === "race"; });
    }
    var hasWeekly = !!(WEEKLY.days && WEEKLY.days.length && WEEKLY.title);
    if (hasWeekly) {
      box.querySelector(".c-weekly").innerHTML = "<div><b>" + esc(WEEKLY.title) + "：毎週" +
        WEEKLY.days.map(function (i) { return WD[i]; }).join("・") + "曜 " + esc(WEEKLY.time || "") + "</b>" +
        (WEEKLY.place ? "<span>" + esc(WEEKLY.place) + "</span>" : "") + (WEEKLY.note ? "<span>" + esc(WEEKLY.note) + "</span>" : "") + "</div>";
    } else {
      box.querySelector(".c-weekly").style.display = "none";
    }

    var used = {};
    items.forEach(function (it) { used[it.type] = true; });
    if (hasWeekly) used.activity = true;
    box.querySelector(".c-legend").innerHTML = Object.keys(TYPES).filter(function (k) { return used[k]; }).map(function (k) {
      return '<span><i style="background:' + (k === "activity" && hasWeekly ? "#eda06a" : TYPES[k].color) + '"></i>' + TYPES[k].label + "</span>";
    }).join("");

    var today = new Date(); today.setHours(0, 0, 0, 0);
    var view = new Date(today.getFullYear(), today.getMonth(), 1);
    var selected = null;

    function dayEvents(k, d) {
      var evs = (byDay[k] || []).slice();
      if (hasWeekly && isWeekly(d)) evs.unshift({ weekly: true, s: d, e: d, type: "activity", title: WEEKLY.title, time: WEEKLY.time, place: WEEKLY.place });
      return evs;
    }
    function fmtRange(it) {
      var a = (it.s.getMonth() + 1) + "/" + it.s.getDate() + "（" + WD[it.s.getDay()] + "）";
      if (+it.e === +it.s) return a;
      return a + " 〜 " + (it.e.getFullYear() !== it.s.getFullYear() ? it.e.getFullYear() + "/" : "") + (it.e.getMonth() + 1) + "/" + it.e.getDate() + "（" + WD[it.e.getDay()] + "）";
    }
    function li(it) {
      var date = (it.s.getFullYear() !== today.getFullYear() ? it.s.getFullYear() + "年 " : "") + fmtRange(it);
      return '<li><span class="c-li-title">' + esc(it.title) + "</span>" +
        [date, it.time, it.place, it.note].filter(Boolean).map(function (m) { return '<span class="c-li-meta">' + esc(m) + "</span>"; }).join("") + "</li>";
    }
    function empty(msg) { return "<li>" + msg + "</li>"; }

    function renderSide() {
      if (selected) {
        var d = parse(selected), evs = dayEvents(selected, d);
        sideTitle.textContent = (d.getMonth() + 1) + "月" + d.getDate() + "日（" + WD[d.getDay()] + "）の予定";
        list.innerHTML = evs.length ? evs.map(li).join("") : empty("この日の予定はありません。");
        return;
      }
      var y = view.getFullYear(), m = view.getMonth();
      var start = new Date(y, m, 1), end = new Date(y, m + 1, 0);
      var isCur = y === today.getFullYear() && m === today.getMonth();
      var from = isCur ? today : start;
      var up = items.filter(function (it) { return it.e >= from && (isCur || it.s <= end); });
      sideTitle.textContent = isCur ? "これからの大会・イベント" : (m + 1) + "月の大会・イベント";
      list.innerHTML = up.length ? up.slice(0, 6).map(li).join("")
        : empty(isCur ? "決まり次第こちらでお知らせします。" : "この月の大会・イベントはありません。");
    }

    function render() {
      var y = view.getFullYear(), m = view.getMonth();
      month.textContent = y + "年 " + (m + 1) + "月";
      var first = new Date(y, m, 1);
      var cur = new Date(y, m, 1 - first.getDay());
      var weeks = Math.ceil((first.getDay() + new Date(y, m + 1, 0).getDate()) / 7);
      var html = "";
      for (var i = 0; i < weeks * 7; i++, cur.setDate(cur.getDate() + 1)) {
        var k = key(cur), evs = dayEvents(k, cur), inMonth = cur.getMonth() === m;
        var cls = "c-day" + (inMonth ? "" : " c-out") + (+cur === +today ? " c-is-today" : "") +
          (evs.length ? " c-has" : "") + (k === selected ? " c-sel" : "") +
          (inMonth ? (cur.getDay() === 0 ? " c-sun" : cur.getDay() === 6 ? " c-sat" : "") : "");
        var label = (cur.getMonth() + 1) + "月" + cur.getDate() + "日" + WD[cur.getDay()] + "曜日" +
          (evs.length ? "、" + evs.map(function (e) { return e.title; }).join("、") : "");
        var main = evs.filter(function (e) { return !e.weekly; })[0];
        var dot = main ? TYPES[main.type].color : "#eda06a";
        var chips = evs.slice(0, 2).map(function (it) {
          return it.weekly ? '<span class="c-chip c-weekly-chip">' + esc(it.title) + "</span>"
            : '<span class="c-chip" style="background:' + TYPES[it.type].color + '">' + esc(it.title) + "</span>";
        }).join("") + (evs.length > 2 ? '<span class="c-more">+' + (evs.length - 2) + "</span>" : "");
        html += '<button type="button" class="' + cls + '" data-day="' + k + '" aria-label="' + esc(label) + '"' +
          (evs.length ? ' aria-pressed="' + (k === selected) + '" style="--c-dot:' + dot + '"' : ' tabindex="-1" aria-disabled="true"') +
          '><span class="c-d">' + cur.getDate() + '</span><span class="c-chips">' + chips + "</span></button>";
      }
      grid.innerHTML = html;
      renderSide();
    }

    box.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("[data-cal],[data-day]") : null;
      if (!b || !box.contains(b)) return;
      var a = b.getAttribute("data-cal");
      if (a === "prev") { view.setMonth(view.getMonth() - 1); selected = null; }
      else if (a === "next") { view.setMonth(view.getMonth() + 1); selected = null; }
      else if (a === "today") { today = new Date(); today.setHours(0, 0, 0, 0); view = new Date(today.getFullYear(), today.getMonth(), 1); selected = null; }
      else {
        var k = b.getAttribute("data-day");
        if (!b.classList.contains("c-has")) return;
        selected = selected === k ? null : k;
        render();
        var again = grid.querySelector('[data-day="' + k + '"]');
        if (again) again.focus();
        return;
      }
      render();
    });
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
