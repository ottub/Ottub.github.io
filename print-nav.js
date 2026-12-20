/* 学習プリント一覧の「中学／高校」の切替と教科タブ（全教科の一覧ページで共通）。
   教科を足すときはこの表だけを直す。各ページは次の2行を置く:
   <nav class="subj-tabs" aria-label="教科" data-current="<フォルダ名>"></nav>
   <script src="../print-nav.js"></script>   （nav の直後。描画前に組み立てるため defer にしない） */
(function () {
  var LEVELS = [
    { key: "jhs", name: "中学", subjects: [
      { dir: "jhs-math-print", name: "数学" },
      { dir: "jhs-sci-print", name: "理科" }
    ] },
    { key: "high", name: "高校", subjects: [
      { dir: "sugoku-print", name: "数学" },
      { dir: "phys-print", name: "物理" },
      { dir: "chem-print", name: "化学" },
      { dir: "bio-print", name: "生物" },
      { dir: "joho-print", name: "情報" },
      { dir: "eng-print", name: "英語" },
      { dir: "kobun-print", name: "古典" }
    ] }
  ];
  var css = ".level-tabs{display:flex;justify-content:center;gap:0;margin:0 auto 10px;width:max-content;border:1px solid var(--line);border-radius:8px;background:#fff;overflow:hidden}" +
    ".level-tabs a{display:block;min-width:76px;padding:4px 16px;font-size:13px;font-weight:600;color:var(--muted);text-decoration:none;text-align:center}" +
    ".level-tabs a+a{border-left:1px solid var(--line)}" +
    ".level-tabs a:hover{color:var(--fg)}" +
    ".level-tabs a[aria-current=page]{background:var(--fg);color:#fff}" +
    "@media (max-width:820px){.subj-tabs{grid-template-columns:repeat(var(--n),minmax(0,1fr))!important;max-width:calc(66px * var(--n))!important}.level-tabs{margin-bottom:8px}.level-tabs a{min-width:64px;padding:4px 12px;font-size:12.5px}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var navs = document.querySelectorAll("nav.subj-tabs[data-current]");
  var nav = navs[navs.length - 1];
  if (!nav) return;
  var cur = nav.getAttribute("data-current");
  var level = LEVELS.filter(function (l) {
    return l.subjects.some(function (s) { return s.dir === cur; });
  })[0] || LEVELS[1];

  function link(href, text, current) {
    var a = document.createElement("a");
    a.href = "../" + href + "/";
    a.textContent = text;
    if (current) a.setAttribute("aria-current", "page");
    return a;
  }
  var lv = document.createElement("nav");
  lv.className = "level-tabs";
  lv.setAttribute("aria-label", "学校段階");
  LEVELS.forEach(function (l) {
    lv.appendChild(link(l.subjects[0].dir, l.name, l === level));
  });
  nav.parentNode.insertBefore(lv, nav);

  nav.textContent = "";
  nav.style.setProperty("--n", level.subjects.length);
  level.subjects.forEach(function (s) {
    nav.appendChild(link(s.dir, s.name, s.dir === cur));
  });
})();
