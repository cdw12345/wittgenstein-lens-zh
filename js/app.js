(function () {
  "use strict";
  var KEY = "wittgenstein-lens-clean-v1";
  var store = {
    get: function (k, d) {
      try { var o = JSON.parse(localStorage.getItem(KEY) || "{}"); return k in o ? o[k] : d; }
      catch (e) { return d; }
    },
    set: function (k, v) {
      try { var o = JSON.parse(localStorage.getItem(KEY) || "{}"); o[k] = v; localStorage.setItem(KEY, JSON.stringify(o)); }
      catch (e) {}
    }
  };

  // 1. Primary-source chapters (no third-party commentary)
  var CHAPTERS = [
    {
      title: "意义即用法",
      ref: "PI §43",
      body: "<p>一个词的意义不是它背后那个看不见的对象，而是它在语言游戏中的用法。对数学表达式而言，问「5 是什么」不如问「我们在哪些实践里用 5、怎样判定用对了」。</p><p>这条命题把哲学追问从「数学对象存在于何处」转向「数学命题如何被使用、如何被检验」。</p>",
      quote: "For a large class of cases … the meaning of a word is its use in the language.",
      note: "§43 给出的是方法论建议，不是「意义只有一个来源」的教条；同一表达式在不同语言游戏中可以有不同的用法与判据。"
    },
    {
      title: "训练与规则扎根",
      ref: "PI §185, §217",
      body: "<p>§185 的「+2 学生」按 0, 2, 4, 6 一直到 1000，之后改按 +4 继续；前 500 步与「每步 +2」完全一致。这说明有限观察不足以唯一确定一条规则。</p><p>§217 追问：如果我只是「自以为」按规则走，与真的按规则走有何区别？答案不在内心状态，而在训练、习俗与可否被公共裁断。</p>",
      quote: "§201：No course of action could be determined by a rule, because every course of action can be made out to accord with the rule.",
      note: "§201 是悖论的提出，不是结论。紧接着的 §202 才是回答：遵循规则是一种实践。"
    },
    {
      title: "实践、生活形式与判断一致",
      ref: "PI §202, §241–242",
      body: "<p>规则不是靠再写一条元规则来为自己辩护（那会无限后退），而是靠共同实践运作。判断一致（Übereinstimmung im Urteil）不是偶然的意见相同，而是语言游戏得以成立的背景。</p><p>因此「2+2=5 是另一种规则」并不成立：在既有 arithmetic 游戏里它是错的；要改变结果，必须连同整套实践一起重建，而不是在同一游戏里任意宣称。</p>",
      quote: "§202：Obedience to a rule is a practice. §241：Agreement in judgement, not agreement in opinions, is what is required.",
      note: "这条把维特根斯坦与「规则相对主义」区分开：规范性保留，但奠基方式从超验对象转向公共实践。"
    },
    {
      title: "私人语言批判与可综览性",
      ref: "PI §293, §360",
      body: "<p>§293 的「甲虫」比喻原本针对私人感觉与私人语言：如果「盒子里的东西」不能进入公共判据，它就不能承担语词意义。把它用于数学时，含义是：数学的确定性不依赖某个不可检查的心智对象。</p><p>§360 提醒我们，接受一个证明往往来自「看到」证明各部分之间的广泛类比与连接，即证明的可综览性（surveyability）。</p>",
      quote: "§360：What I have in mind is that a proof is a configuration whose parts stand in relations of mutual support.",
      note: "「可综览」不等于「一眼看出」；它是通过训练获得的、把结构性联系看成一个整体的能力。"
    },
    {
      title: "早期立场与后期转向",
      ref: "TLP 4.461 / PI",
      body: "<p>《逻辑哲学论》4.461 把重言式与矛盾式称为「没有说出任何东西」：例如「明天下雨或者不下雨」永真，却不提供经验信息。这是早期图像论框架下的判断。</p><p>后期《哲学研究》不再用单一的「图像/逻辑形式」解释全部语言，而是描述多种语言游戏各自的有效性条件。把两期立场混用，会造成「逻辑比数学更根本」或「数学只是同义反复」的误读。</p>",
      quote: "TLP 4.461：Tautologies and contradictions say nothing.",
      note: "引用 TLP 4.461 时必须标明它是早期立场；不能当作维特根斯坦一生的最终结论。"
    },
    {
      title: "文献事实与写作年代",
      ref: "RFM (1937–1944; 1956)",
      body: "<p><em>Remarks on the Foundations of Mathematics</em> 写于 1937–1944 年，与《哲学研究》后期工作同期；由 von Wright、Rhees、Anscombe 编辑，1956 年由 Blackwell 出版，1978 年修订。它是遗稿与评注汇编，并非体系化专著。</p><p>准确陈述成书与出版年代，是避免把历史叙述变成「事后预言」叙事的前提。</p>",
      quote: "RFM：remarks, not a treatise — written 1937–1944, published 1956.",
      note: "本页只陈述可查证的文献学事实，不对任何现代技术作「早已预言」式归因。"
    }
  ];

  var chapterList = document.getElementById("chapterList");
  var chapterPanel = document.getElementById("chapterPanel");
  var current = 0;
  var read = store.get("read", []);

  CHAPTERS.forEach(function (c, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chapter-btn";
    b.setAttribute("role", "tab");
    b.innerHTML = '<span class="cp-part">' + (i + 1) + '</span><span>' + c.title + '</span><span class="cp-time">' + c.ref + '</span>';
    b.addEventListener("click", function () { selectChapter(i); });
    chapterList.appendChild(b);
  });

  function selectChapter(i) {
    current = i;
    var c = CHAPTERS[i];
    chapterPanel.innerHTML =
      '<div class="cp-top"><span class="chip">原典条目 ' + (i + 1) + '/' + CHAPTERS.length + '</span><span class="chip">' + c.ref + '</span></div>' +
      '<h3>' + c.title + '</h3>' + c.body +
      '<div class="quote"><span class="tag">原典引文</span>' + c.quote + '</div>' +
      '<div class="note"><b>边界注脚</b>　' + c.note + '</div>';
    Array.prototype.forEach.call(chapterList.children, function (el, k) {
      el.classList.toggle("active", k === i);
      el.classList.toggle("done", read.indexOf(k) !== -1);
      el.setAttribute("aria-selected", k === i ? "true" : "false");
    });
    if (read.indexOf(i) === -1) { read.push(i); store.set("read", read); }
    Array.prototype.forEach.call(chapterList.children, function (el, k) {
      el.classList.toggle("done", read.indexOf(k) !== -1);
    });
    updateProgress();
  }

  function updateProgress() {
    var el = document.getElementById("progressPill");
    if (el) el.textContent = "已读 " + read.length + " / " + CHAPTERS.length;
  }
  var pill = document.createElement("div");
  pill.className = "progress-pill";
  pill.id = "progressPill";
  chapterList.parentNode.insertBefore(pill, chapterList);
  selectChapter(0);

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" && current > 0) selectChapter(current - 1);
    if (e.key === "ArrowRight" && current < CHAPTERS.length - 1) selectChapter(current + 1);
  });

  // 2. Concept labs
  var labTabs = document.getElementById("labTabs");
  var labPanels = ["rule", "token", "pi"].map(function (k) { return document.getElementById("lab-" + k); });
  function showLab(k) {
    labPanels.forEach(function (p) { p.classList.toggle("active", p.id === "lab-" + k); p.hidden = p.id !== "lab-" + k; });
    Array.prototype.forEach.call(labTabs.children, function (b) {
      var on = b.dataset.lab === k;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
  }
  Array.prototype.forEach.call(labTabs.children, function (b) {
    b.addEventListener("click", function () { showLab(b.dataset.lab); });
  });
  showLab("rule");

  var RULES = [
    { id: "A", label: "规则 A：每步 +2", next: 12, ok: true, msg: "符合「每步 +2」。这是目前最简洁的延续，但并非唯一与已给项相容的规则。" },
    { id: "B", label: "规则 B：1000 之前 +2，之后 +4", next: 12, ok: true, msg: "前 500 项与规则 A 完全一致，第 501 项才分岔；仅凭前 6 项无法排除它。" },
    { id: "C", label: "规则 C：按 quus 运算（x,y<57 时加法，否则 =5）", next: 12, ok: true, msg: "在 x,y<57 的范围内与加法一致；它说明「有限样本不唯一决定规则」的一般性结构。" },
    { id: "D", label: "规则 D：第 6 项之后改写为 100", next: 100, ok: false, msg: "这条规则同样与已给项相容，只是复杂度更高；它提醒我们「正确继续」依赖实践中对简洁性与一致性的共同判据。" }
  ];
  var ruleChoices = document.getElementById("ruleChoices");
  var ruleFeedback = document.getElementById("ruleFeedback");
  RULES.forEach(function (r) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "rule-btn";
    b.textContent = r.label;
    b.addEventListener("click", function () {
      ruleFeedback.innerHTML = "<b>你选了 " + r.id + "</b>：" + r.msg + " 在 2, 4, 6, 8, 10 之后，按各自规则得出的下一项是 <strong>" + r.next + "</strong>。";
      ruleFeedback.className = "feedback show " + (r.ok ? "good" : "bad");
      Array.prototype.forEach.call(ruleChoices.children, function (el, k) {
        el.setAttribute("aria-pressed", RULES[k].id === r.id ? "true" : "false");
      });
    });
    ruleChoices.appendChild(b);
  });

  var tokDemo = document.getElementById("tokDemo");
  var tokFeedback = document.getElementById("tokFeedback");
  var tokDirect = document.getElementById("tokDirect");
  var tokSteps = document.getElementById("tokSteps");
  function setTokMode(mode) {
    tokDirect.setAttribute("aria-pressed", mode === "direct" ? "true" : "false");
    tokSteps.setAttribute("aria-pressed", mode === "steps" ? "true" : "false");
  }
  tokDirect.addEventListener("click", function () {
    setTokMode("direct");
    tokDemo.innerHTML = '<div class="tok-prompt">1398 × 4932 = ?</div><div class="prob-row top"><span>直接给出一位数字</span><div class="prob-bar"><i style="width:64%"></i></div><span class="prob-val">64%</span></div>'
      + '<div class="prob-row"><span>候选答案若干</span><div class="prob-bar"><i style="width:36%"></i></div><span class="prob-val">36%</span></div>';
    tokFeedback.innerHTML = "教学示意：概率条为演示用虚构数值，不代表任何具体模型的真实输出分布。不展开中间步骤时，答案容易看起来合理却不可复核。请输入你心算的结果，再切换到分步外化核对。";
    tokFeedback.className = "feedback show";
  });
  tokSteps.addEventListener("click", function () {
    setTokMode("steps");
    tokDemo.innerHTML =
      '<div class="seq-box">1398 × 4000 = 5,592,000<br>1398 × 900 = 1,258,200<br>1398 × 30 = 41,940<br>1398 × 2 = 2,796<br><strong>合计 = 6,894,936</strong></div>';
    tokFeedback.innerHTML = "每一步都可独立复算，结论由外部符号支撑，而不是由生成流畅度支撑。";
    tokFeedback.className = "feedback show good";
  });
  tokDemo.innerHTML = '<div class="tok-prompt">1398 × 4932 = ?</div><p class="caption">选择「直接回答」或「分步外化」开始。</p>';

  document.getElementById("piBtn").addEventListener("click", function () {
    var s = window.PI_DIGITS || "";
    var idx = s.indexOf("7777");
    if (idx < 0) return;
    document.getElementById("piBox").innerHTML = "π = 3." + s.slice(0, idx) + '<mark id="piMark">' + s.slice(idx, idx + 4) + "</mark>" + s.slice(idx + 4);
    document.getElementById("piMeta").textContent = "定位结果：首次出现在小数点后第 " + (idx + 1) + "–" + (idx + 4) + " 位（基于 Chudnovsky 算法独立生成的前 " + s.length + " 位）。";
  });

  // 3. Reflection: practices & quiz
  var PRACTICES = [
    "挑一条你最近相信的数学或统计结论，写出它的公共判据（如何独立复核）。",
    "找一次「解释得通但并未验证」的经历，补上可复算的步骤或工具调用。",
    "为一个你常用的 AI 提示词补一条反例与边界条件，并说明失败时如何升级处理。"
  ];
  var practiceList = document.getElementById("practiceList");
  var checked = store.get("practice", []);
  PRACTICES.forEach(function (t, i) {
    var row = document.createElement("label");
    row.className = "answer-row";
    row.innerHTML = '<input type="checkbox" data-i="' + i + '"' + (checked.indexOf(i) !== -1 ? " checked" : "") + '><span>' + t + "</span>";
    row.querySelector("input").addEventListener("change", function (e) {
      checked = Array.prototype.slice.call(practiceList.querySelectorAll("input:checked")).map(function (x) { return +x.dataset.i; });
      store.set("practice", checked);
      document.getElementById("practiceFeedback").textContent = "已完成 " + checked.length + " / " + PRACTICES.length + " 项练习（已保存在本机）。";
      document.getElementById("practiceFeedback").className = "feedback show";
    });
    practiceList.appendChild(row);
  });
  document.getElementById("practiceFeedback").textContent = "已完成 " + checked.length + " / " + PRACTICES.length + " 项练习（已保存在本机）。";
  document.getElementById("practiceFeedback").className = "feedback show";

  var quizBox = document.getElementById("quizBox");
  var quizResult = document.getElementById("quizResult");
  var quiz = window.QUIZ || [];
  var quizMeta = window.QUIZ_META || {};
  var DIMS = Object.keys(quizMeta).length ? Object.keys(quizMeta) : ["A", "B", "C", "D"];
  var Likert = ["1 完全不同意", "2 不太同意", "3 中立", "4 比较同意", "5 完全同意"];
  var savedQuiz = store.get("quiz", null);
  var savedAnswers = (savedQuiz && savedQuiz.answers) || null;

  quiz.forEach(function (q, i) {
    var card = document.createElement("div");
    card.className = "quiz-q";
    var d = q.d || "A";
    var opts = Likert.map(function (o, k) {
      var checkedAttr = savedAnswers && String(savedAnswers[i]) === String(k + 1) ? " checked" : "";
      return '<label><input type="radio" name="q' + i + '" value="' + (k + 1) + '"' + checkedAttr + '><span>' + o + "</span></label>";
    }).join("");
    card.innerHTML = '<div class="q-card"><span class="qt"><span class="dim-tag">' + esc(d) + "</span>" + (i + 1) + '. ' + esc(q.t)
      + '</span><div class="likert" role="radiogroup" aria-label="第 ' + (i + 1) + ' 题">' + opts + "</div></div>";
    quizBox.appendChild(card);
  });

  function dimName(d) { return quizMeta[d] ? quizMeta[d].name : d; }

  function renderQuizResult() {
    var dims = {};
    DIMS.forEach(function (d) { dims[d] = 0; });
    var answered = 0;
    quiz.forEach(function (q, i) {
      var sel = quizBox.querySelector('input[name="q' + i + '"]:checked');
      if (!sel) return;
      answered++;
      var d = q.d || "A";
      dims[d] = (dims[d] || 0) + Number(sel.value);
    });
    if (answered < quiz.length) {
      quizResult.className = "quiz-result show";
      quizResult.innerHTML = '<div class="feedback show bad">还有 ' + (quiz.length - answered)
        + ' 题未作答，请完成全部 ' + quiz.length + ' 题后提交。</div>';
      return false;
    }
    var max = Math.max.apply(null, DIMS.map(function (d) { return dims[d]; }));
    var tops = DIMS.filter(function (d) { return dims[d] === max; });
    var cells = DIMS.map(function (d) {
      return '<div class="score-cell' + (dims[d] === max ? " top" : "") + '">'
        + esc(dimName(d)) + '<b>' + dims[d] + ' / 15</b></div>';
    }).join("");
    var headline = tops.length > 1
      ? "并列主导倾向：<strong>" + tops.map(dimName).map(esc).join("、") + "</strong>（均为 " + max + " 分，按并列呈现，不强行单选）"
      : "主导倾向：<strong>" + esc(dimName(tops[0])) + "</strong>（" + max + " 分）";
    var interp = tops.map(function (d) {
      return quizMeta[d] && quizMeta[d].desc
        ? '<div class="interp"><b>' + esc(dimName(d)) + "</b>：" + esc(quizMeta[d].desc) + "</div>"
        : "";
    }).join("");
    quizResult.className = "quiz-result show";
    quizResult.innerHTML = "<b>倾向结果</b>　" + headline
      + '<div class="score-grid">' + cells + "</div>" + interp
      + '<p class="caption">计分：四维各 3 题，5 点单选求和，满分 15；最高分维度为主导倾向，同分并列呈现。自测仅为启发式参考，不构成心理学测量；全部计算在本机完成，不上传任何选择。</p>';
    store.set("quiz", {
      answers: quiz.map(function (_, i) {
        var s = quizBox.querySelector('input[name="q' + i + '"]:checked');
        return s ? Number(s.value) : null;
      }),
      dims: dims
    });
    return true;
  }

  document.getElementById("quizSubmit").addEventListener("click", renderQuizResult);
  document.getElementById("quizReset").addEventListener("click", function () {
    Array.prototype.forEach.call(quizBox.querySelectorAll("input:checked"), function (el) { el.checked = false; });
    quizResult.className = "quiz-result";
    quizResult.innerHTML = "";
    store.set("quiz", null);
  });
  if (savedQuiz && savedQuiz.dims) renderQuizResult();

  // 4. AI manual
  var manualTabs = document.getElementById("manualTabs");
  var manualPanel = document.getElementById("manualPanel");
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>]/g, function (c) { return c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;"; }); }
  function renderPrinciples(arr) {
    return '<div class="principles">' + arr.map(function (x) {
      return '<div class="principle"><h3>' + esc(x.name) + '</h3><p class="caption">' + esc(x.concept || "") + " · " + esc(x.one || "") + "</p>" +
        '<p><b>场景</b>　' + esc(x.scene || "") + "</p><p><b>做法</b>　" + esc(x.action || "") + "</p>" +
        '<p class="caption"><b>判据</b>　' + esc(x.criteria || "") + "</p>" +
        '<p class="caption"><b>失效方式</b>　' + esc(x.fail || "") + "</p>" +
        '<p class="caption"><b>反例</b>　' + esc(x.counter || "") + "</p></div>";
    }).join("") + "</div>";
  }
  function renderAnti(arr) {
    return '<div class="anti">' + arr.map(function (x) {
      return '<div class="anti-card"><h3>' + esc(x.name) + '</h3><p><b>为什么危险</b>　' + esc(x.why || "") + '</p><p><b>更好的做法</b>　' + esc(x.better || "") + "</p></div>";
    }).join("") + "</div>";
  }
  function renderCases(arr) {
    return '<div class="verify-grid">' + arr.map(function (x) {
      return '<div class="case"><h3>' + esc(x.title) + '</h3><p>' + esc(x.body) + '</p><div class="verdict">' + esc(x.verdict || "") + "</div></div>";
    }).join("") + "</div>";
  }
  function renderTimeline(items) {
    return '<div class="timeline">' + items.map(function (t) {
      return '<div class="layer"><span class="chip">' + esc(t.when || "") + '</span> <span class="flag">' + esc(t.flag || "") + '</span> <span>' + (t.what || "") + "</span></div>";
    }).join("") + "</div>";
  }
  function renderManual(k) {
    if (k === "use") manualPanel.innerHTML = renderPrinciples(window.USE_PRINCIPLES || []);
    else if (k === "dev") manualPanel.innerHTML = renderPrinciples(window.DEV_PRINCIPLES || []);
    else if (k === "anti") manualPanel.innerHTML = renderAnti(window.ANTI || []);
    else if (k === "cases") manualPanel.innerHTML = renderCases(window.CASES || []);
    else if (k === "timeline") manualPanel.innerHTML = renderTimeline(window.TIMELINE || []);
    manualPanel.classList.add("active");
    Array.prototype.forEach.call(manualTabs.children, function (b) {
      var on = b.dataset.mtab === k;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
  }
  Array.prototype.forEach.call(manualTabs.children, function (b) {
    b.addEventListener("click", function () { renderManual(b.dataset.mtab); });
  });
  renderManual("use");
  document.getElementById("timelineList").innerHTML = renderTimeline(window.TIMELINE || []);

  // 5. Assets
  document.getElementById("skillPreview").textContent = window.SKILL_MD || "";
  function copyText(text, statusEl, msg) {
    function done() {
      statusEl.textContent = msg;
      statusEl.className = "copy-status show";
      setTimeout(function () { statusEl.textContent = ""; statusEl.className = "copy-status"; }, 2500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
    else done();
  }
  document.getElementById("copySkill").addEventListener("click", function () {
    copyText(window.SKILL_MD || "", document.getElementById("copyStatus"), "已复制 SKILL.md 全文");
  });
  document.getElementById("copyRole").addEventListener("click", function () {
    copyText(document.getElementById("rolePrompt").textContent, document.getElementById("copyStatus"), "已复制角色提示词");
  });

  // 6. Theme & back to top
  var themeBtn = document.getElementById("themeBtn");
  var theme = store.get("theme", "light");
  function applyTheme(t) { document.documentElement.dataset.theme = t; store.set("theme", t); }
  applyTheme(theme);
  themeBtn.addEventListener("click", function () { applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); });
  var toTop = document.getElementById("toTop");
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  function updateToTop() { toTop.classList.toggle("show", window.scrollY > 500); }
  window.addEventListener("scroll", updateToTop, { passive: true });
  updateToTop();
})();
