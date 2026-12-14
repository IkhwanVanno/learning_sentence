(function () {
  "use strict";

  /* ---------- Content ---------- */
  var TYPES = {
    declarative: {
      name: "Declarative Sentence",
      short: "Declarative",
      purpose: "To state facts, opinions or information.",
      clue: "It ends with a period (.)",
      bg: "#B5E3FF",
      ink: "#0E4A66",
    },
    interrogative: {
      name: "Interrogative Sentence",
      short: "Interrogative",
      purpose: "To ask questions.",
      clue: "It ends with a question mark (?)",
      bg: "#D9CCFF",
      ink: "#3C2A7A",
    },
    imperative: {
      name: "Imperative Sentence",
      short: "Imperative",
      purpose: "To give commands, instructions, requests or advice.",
      clue: "It starts with a verb, and the subject 'you' is understood.",
      bg: "#B8F2D6",
      ink: "#0E5A3E",
    },
    exclamatory: {
      name: "Exclamatory Sentence",
      short: "Exclamatory",
      purpose: "To express strong emotions or feelings.",
      clue: "It ends with an exclamation mark (!)",
      bg: "#FFC2B5",
      ink: "#7A2A1A",
    },
  };

  // 12 flashcards, 3 per type
  var CARDS = [
    { id: "c1", text: "I love playing football.", type: "declarative" },
    { id: "c2", text: "Where do you live?", type: "interrogative" },
    { id: "c3", text: "Please close the door.", type: "imperative" },
    { id: "c4", text: "What a beautiful day!", type: "exclamatory" },
    {
      id: "c5",
      text: "The library opens at eight every morning.",
      type: "declarative",
    },
    { id: "c6", text: "Are you coming to the party?", type: "interrogative" },
    {
      id: "c7",
      text: "Always wear a helmet when you ride a bike.",
      type: "imperative",
    },
    { id: "c8", text: "How amazing this view is!", type: "exclamatory" },
    {
      id: "c9",
      text: "Water boils at one hundred degrees Celsius.",
      type: "declarative",
    },
    {
      id: "c10",
      text: "What time does the train leave?",
      type: "interrogative",
    },
    {
      id: "c11",
      text: "Don't forget to bring your homework tomorrow.",
      type: "imperative",
    },
    {
      id: "c12",
      text: "What a surprise to see you here!",
      type: "exclamatory",
    },
  ];

  // 12 quiz questions, none repeated from the flashcard deck
  var QUIZ = [
    {
      text: "My sister speaks three languages.",
      type: "declarative",
      why: "It states a fact about my sister and ends with a period.",
    },
    {
      text: "Do you like spicy food?",
      type: "interrogative",
      why: "It asks a question and begins with the helping verb 'Do'.",
    },
    {
      text: "Turn off the lights when you leave.",
      type: "imperative",
      why: "It starts with the verb 'Turn' and gives an instruction.",
    },
    {
      text: "What a delicious meal!",
      type: "exclamatory",
      why: "It starts with 'What a' and shows strong feeling.",
    },
    {
      text: "Our class visited the science museum last week.",
      type: "declarative",
      why: "It reports something that happened, so it is a statement.",
    },
    {
      text: "How many books did you read this summer?",
      type: "interrogative",
      why: "It asks for information with the question words 'How many'.",
    },
    {
      text: "Sit down and open your notebook.",
      type: "imperative",
      why: "It starts with the verb 'Sit' and gives two commands.",
    },
    {
      text: "I can't believe we won!",
      type: "exclamatory",
      why: "It shows surprise and ends with an exclamation mark.",
    },
    {
      text: "The sun rises in the east.",
      type: "declarative",
      why: "It states a fact that is always true.",
    },
    {
      text: "Is the cafeteria open on Sundays?",
      type: "interrogative",
      why: "It begins with 'Is' and ends with a question mark.",
    },
    {
      text: "Please send me the report by Friday.",
      type: "imperative",
      why: "It is a polite request, and it starts with the verb 'send'.",
    },
    {
      text: "How quietly the cat walks!",
      type: "exclamatory",
      why: "It starts with 'How' and expresses admiration.",
    },
    {
      text: "My brother plays football every Sunday.",
      type: "declarative",
      why: "This sentence gives information or states a fact about my brother.",
    },
    {
      text: "Please close the door quietly.",
      type: "imperative",
      why: "This sentence gives a command or request to someone.",
    },
    {
      text: "Where did you put my book?",
      type: "interrogative",
      why: "This sentence asks a question and ends with a question mark.",
    },
  ];

  var BADGES = {
    first: {
      name: "First Flip",
      desc: "Flip your first flashcard",
      cls: "b-first",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/></svg>',
    },
    quick: {
      name: "Quick Thinker",
      desc: "Answer 5 questions correctly",
      cls: "b-quick",
      icon: '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor"/></svg>',
    },
    master: {
      name: "Sentence Master",
      desc: "Score 90% or more on the quiz",
      cls: "b-master",
      icon: '<svg viewBox="0 0 24 24"><path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 13h2v4h3v2H8v-2h3z" fill="currentColor"/></svg>',
    },
  };

  var LEVEL_TITLES = [
    "Word Rookie",
    "Sentence Explorer",
    "Grammar Ranger",
    "Sentence Master",
  ];
  var XP_PER_LEVEL = 60;
  var STORE_KEY = "sentenceQuest.v1";
  var CHECK_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';

  /* ---------- Helpers ---------- */
  function $(sel) {
    return document.querySelector(sel);
  }
  function $$(sel) {
    return Array.prototype.slice.call(document.querySelectorAll(sel));
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  function defaults() {
    return { xp: 0, revealed: [], badges: [], correctTotal: 0, bestPct: null };
  }
  function load() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return Object.assign(defaults(), saved);
    } catch (e) {
      return defaults();
    }
  }
  var state = load();
  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) {
      /* storage unavailable: keep going */
    }
  }

  /* ---------- Gamification ---------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.classList.remove("show");
    }, 2800);
  }

  function awardXP(n) {
    state.xp += n;
    save();
    renderStats();
  }

  function unlock(id) {
    if (state.badges.indexOf(id) !== -1) return;
    state.badges.push(id);
    save();
    renderBadges(id);
    toast("Achievement unlocked: " + BADGES[id].name);
  }

  function renderBadges(justUnlocked) {
    $$(".js-badges").forEach(function (row) {
      row.innerHTML = Object.keys(BADGES)
        .map(function (id) {
          var b = BADGES[id];
          var on = state.badges.indexOf(id) !== -1;
          return (
            '<div class="badge ' +
            (on ? "on " : "locked ") +
            b.cls +
            (justUnlocked === id ? " pop" : "") +
            '" title="' +
            b.desc +
            '">' +
            '<span class="badge-icon">' +
            b.icon +
            "</span>" +
            "<span>" +
            b.name +
            "<br><small>" +
            (on ? "Unlocked" : b.desc) +
            "</small></span></div>"
          );
        })
        .join("");
    });
  }

  function renderStats() {
    var total = CARDS.length;
    var done = state.revealed.length;
    var level = Math.floor(state.xp / XP_PER_LEVEL) + 1;
    var inLevel = state.xp % XP_PER_LEVEL;
    var title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
    set(".js-level", level);
    set(".js-level-title", title);
    set(".js-xp", state.xp);
    set(".js-xp-big", state.xp);
    set(".js-next-xp", "Next level at " + level * XP_PER_LEVEL + " XP");
    set(".js-cards-done", done);
    set(".js-cards-total", total);
    set(".js-quiz-correct", quizCorrectShown);
    set(".js-best", state.bestPct === null ? "none yet" : state.bestPct + "%");
    $$(".js-level-bar").forEach(function (el) {
      el.style.width = (inLevel / XP_PER_LEVEL) * 100 + "%";
    });
    $$(".js-cards-bar").forEach(function (el) {
      el.style.width = (done / total) * 100 + "%";
    });
  }
  function set(sel, val) {
    $$(sel).forEach(function (el) {
      el.textContent = val;
    });
  }

  /* ---------- Flashcards ---------- */
  var deck = CARDS.slice();
  var idx = 0;
  var flipped = false;
  var stage = $("#stage");
  var card = $("#card");

  function currentCard() {
    return deck[idx];
  }

  function renderCard() {
    var c = currentCard();
    var t = TYPES[c.type];
    $("#frontText").textContent = "\u201C" + c.text + "\u201D";
    $("#backType").textContent = t.name;
    $("#backPurpose").textContent = "Purpose: " + t.purpose;
    $("#backClue").textContent = "Clue: " + t.clue;
    var back = $("#back");
    back.style.setProperty("--c-bg", t.bg);
    back.style.setProperty("--c-ink", t.ink);
    card.classList.toggle("is-flipped", flipped);
    card.setAttribute(
      "aria-label",
      "Flashcard " +
        (idx + 1) +
        " of " +
        deck.length +
        ". Press Enter or Space to flip",
    );

    $("#counter").textContent = idx + 1 + " / " + deck.length;
    $("#flipBtn").textContent = flipped ? "Show Front" : "Flip Card";

    var chip = $("#statusChip");
    var answered = state.revealed.indexOf(c.id) !== -1;
    chip.classList.toggle("done", answered);
    chip.innerHTML = answered
      ? CHECK_ICON + "<span>Answered</span>"
      : "<span>Not answered yet</span>";
    $("#typeHint").textContent = flipped
      ? "Did you get it right?"
      : "Which sentence type is it?";

    renderDots();
  }

  function renderDots() {
    var wrap = $("#dots");
    if (!wrap.children.length) {
      deck.forEach(function (c, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "dot";
        b.textContent = i + 1;
        b.setAttribute("aria-label", "Go to card " + (i + 1));
        b.dataset.index = i;
        wrap.appendChild(b);
      });
    }
    Array.prototype.forEach.call(wrap.children, function (b, i) {
      var c = deck[i];
      b.classList.toggle("done", state.revealed.indexOf(c.id) !== -1);
      b.classList.toggle("current", i === idx);
      b.setAttribute("aria-current", i === idx ? "true" : "false");
    });
    $("#counter").setAttribute("data-answered", state.revealed.length);
    $("#counter").title = state.revealed.length + " answered";
    renderStats();
  }

  function reveal() {
    var c = currentCard();
    if (state.revealed.indexOf(c.id) !== -1) return;
    state.revealed.push(c.id);
    awardXP(5);
    if (state.revealed.length === 1) {
      unlock("first");
    }
    save();
    renderDots();
  }

  function setFlipped(v) {
    flipped = v;
    if (flipped) reveal();
    renderCard();
  }

  function goTo(n) {
    stage.classList.add("fading");
    setTimeout(function () {
      idx = (n + deck.length) % deck.length;
      flipped = false;
      renderCard();
      stage.classList.remove("fading");
    }, 180);
  }

  card.addEventListener("click", function () {
    setFlipped(!flipped);
  });
  card.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped(!flipped);
    }
  });
  $("#flipBtn").addEventListener("click", function () {
    setFlipped(!flipped);
  });
  $("#showBtn").addEventListener("click", function () {
    setFlipped(true);
  });
  $("#prevBtn").addEventListener("click", function () {
    goTo(idx - 1);
  });
  $("#nextBtn2").addEventListener("click", function () {
    goTo(idx + 1);
  });
  $("#shuffleBtn").addEventListener("click", function () {
    stage.classList.add("fading");
    setTimeout(function () {
      deck = shuffle(CARDS);
      idx = 0;
      flipped = false;
      renderCard();
      stage.classList.remove("fading");
      toast("Deck shuffled");
    }, 180);
  });
  $("#dots").addEventListener("click", function (e) {
    var b = e.target.closest(".dot");
    if (!b) return;
    goTo(parseInt(b.dataset.index, 10));
  });

  /* ---------- Quiz ---------- */
  var qOrder = [];
  var qIdx = 0;
  var qCorrect = 0;
  var qAnswered = false;
  var quizCorrectShown = 0;
  var playEl = $("#quizPlay");
  var resultEl = $("#quizResult");

  function startQuiz() {
    qOrder = shuffle(
      QUIZ.map(function (_, i) {
        return i;
      }),
    );
    qIdx = 0;
    qCorrect = 0;
    qAnswered = false;
    quizCorrectShown = 0;
    playEl.hidden = false;
    resultEl.hidden = true;
    renderQuestion();
    renderStats();
  }

  function renderQuestion() {
    var q = QUIZ[qOrder[qIdx]];
    $("#qNum").textContent = "Question " + (qIdx + 1) + " of " + QUIZ.length;
    $("#qScore").textContent = "Score: " + qCorrect;
    $("#qBar").style.width = (qIdx / QUIZ.length) * 100 + "%";
    $("#qSentence").textContent = "\u201C" + q.text + "\u201D";
    $$(".opt").forEach(function (b) {
      b.disabled = false;
      b.classList.remove("correct", "wrong", "dim");
    });
    $("#feedback").hidden = true;
    $("#feedback").className = "feedback";
    var next = $("#nextQBtn");
    next.disabled = true;
    next.textContent =
      qIdx === QUIZ.length - 1 ? "See Results" : "Next Question";
    qAnswered = false;
  }

  function answerQuestion(choice) {
    if (qAnswered) return;
    qAnswered = true;
    var q = QUIZ[qOrder[qIdx]];
    var right = choice === q.type;
    var t = TYPES[q.type];

    $$(".opt").forEach(function (b) {
      b.disabled = true;
      var a = b.dataset.answer;
      if (a === q.type) b.classList.add("correct");
      else if (a === choice) b.classList.add("wrong");
      else b.classList.add("dim");
    });

    var fb = $("#feedback");
    fb.hidden = false;
    fb.classList.add(right ? "ok" : "no");
    $("#fbTitle").textContent = right
      ? "Correct! +10 XP"
      : "Not quite. It is " + t.name + ".";
    $("#fbText").textContent = q.why + " Purpose: " + t.purpose;

    if (right) {
      qCorrect++;
      quizCorrectShown++;
      state.correctTotal++;
      save();
      awardXP(10);
      if (state.correctTotal >= 5) unlock("quick");
    }
    $("#qScore").textContent = "Score: " + qCorrect;
    $("#qBar").style.width = ((qIdx + 1) / QUIZ.length) * 100 + "%";
    $("#nextQBtn").disabled = false;
    renderStats();
  }

  function nextQuestion() {
    if (!qAnswered) return;
    if (qIdx < QUIZ.length - 1) {
      qIdx++;
      renderQuestion();
    } else {
      showResults();
    }
  }

  function showResults() {
    var total = QUIZ.length;
    var pct = Math.round((qCorrect / total) * 100);
    if (state.bestPct === null || pct > state.bestPct) state.bestPct = pct;
    save();
    $("#resBig").textContent = qCorrect + " / " + total;
    $("#resPct").textContent = pct + "% correct";
    var msg;
    if (pct >= 90)
      msg =
        "Sentence Master! You really know your sentence types. Your badge is unlocked.";
    else if (pct >= 70)
      msg =
        "Great work! Flip through the cards once more and try for 90% next time.";
    else
      msg =
        "Good start! Review the four sentence types, then give the quiz another go.";
    $("#resMsg").textContent = msg;
    if (pct >= 90) unlock("master");
    playEl.hidden = true;
    resultEl.hidden = false;
    renderBadges();
    renderStats();
    celebrate();
  }

  $("#options").addEventListener("click", function (e) {
    var b = e.target.closest(".opt");
    if (!b || b.disabled) return;
    answerQuestion(b.dataset.answer);
  });
  $("#nextQBtn").addEventListener("click", nextQuestion);
  $("#restartBtn").addEventListener("click", startQuiz);
  $("#restartBtn2").addEventListener("click", startQuiz);

  /* ---------- Celebration ---------- */
  function celebrate() {
    var colors = ["#FF8A75", "#B5E3FF", "#D9CCFF", "#B8F2D6", "#FFE27A"];
    for (var i = 0; i < 90; i++) {
      var p = document.createElement("span");
      p.className = "confetti";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dx", (Math.random() - 0.5) * 240 + "px");
      p.style.setProperty("--rot", Math.random() * 720 - 360 + "deg");
      p.style.animationDuration = 2.2 + Math.random() * 1.8 + "s";
      p.style.animationDelay = Math.random() * 0.4 + "s";
      document.body.appendChild(p);
      setTimeout(
        (function (el) {
          return function () {
            el.remove();
          };
        })(p),
        4800,
      );
    }
  }

  /* ---------- Navigation highlight ---------- */
  var navLinks = $$(".nav-links a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var id = en.target.id;
          navLinks.forEach(function (a) {
            a.setAttribute(
              "aria-current",
              a.getAttribute("href") === "#" + id ? "true" : "false",
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["home", "learn", "flashcards", "quiz", "about"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  /* ---------- Init ---------- */
  renderBadges();
  renderStats();
  deck = CARDS.slice();
  renderCard();
  startQuiz();
})();
