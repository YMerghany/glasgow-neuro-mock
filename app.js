/*
 * Glasgow Neuro Mock: the page.
 * Three screens (start, exam, review) drawn from the paper in questions.js.
 * The rules (marking, countdown, saving) are in logic.js; this file only draws
 * and listens. Question content is always inserted as text, never as HTML.
 */
(function () {
  "use strict";

  var L = window.MockLogic;
  var app = document.getElementById("app");
  var live = document.getElementById("live");
  var wide = window.matchMedia("(min-width: 1024px)");

  // Hover colours only on devices that really hover; on a phone they stick.
  if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    document.documentElement.classList.add("can-hover");
  }

  var DANGER_SECONDS = 5 * 60;
  var THEME_KEY = "gn-mock:theme";

  var paper = null;
  var attempt = null;
  var screen = "";
  var storageOk = true;
  var timerId = 0;
  var lastRemaining = null;

  // Things that are about the screen, not the attempt, so they are not saved.
  var ui = {
    panelOpen: true,
    hideMode: false,
    shownFor: null,
    filter: "all",
    open: {},
  };

  /* ---- small helpers ---------------------------------------------------- */

  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k.slice(0, 2) === "on") node.addEventListener(k.slice(2), v);
        else if (k === "checked") node.checked = Boolean(v);
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    for (var i = 2; i < arguments.length; i += 1) add(node, arguments[i]);
    return node;
  }

  function add(node, child) {
    if (child == null || child === false) return;
    if (Array.isArray(child)) {
      child.forEach(function (c) {
        add(node, c);
      });
    } else if (typeof child === "string" || typeof child === "number") {
      node.appendChild(document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }

  var ICONS = {
    arrowLeft: ["M19 12H5", "M11 6l-6 6 6 6"],
    arrowRight: ["M5 12h14", "M13 6l6 6-6 6"],
    flag: ["M5 21V4", "M5 4h12l-2.5 4.5L17 13H5"],
    close: ["M6 6l12 12", "M18 6L6 18"],
    check: ["M5 12.5l4.5 4.5L19 7.5"],
    eye: ["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
    eyeOff: ["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z", "M4 4l16 16"],
    panel: ["M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M15 4v16"],
    grid: ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h6v6h-6z"],
    sun: ["M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z", "M12 2v2", "M12 20v2", "M2 12h2", "M20 12h2", "M4.9 4.9l1.4 1.4", "M17.7 17.7l1.4 1.4", "M4.9 19.1l1.4-1.4", "M17.7 6.3l1.4-1.4"],
    moon: ["M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"],
    chevron: ["M6 9l6 6 6-6"],
    zoom: ["M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12z", "M20 20l-4.5-4.5", "M11 8.5v5", "M8.5 11h5"],
    clock: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "M12 7v5l3 2"],
    marker: ["M4 20h4l10-10-4-4L4 16z", "M13 7l4 4"],
    minus: ["M7 12h10"],
  };

  function icon(name, extraClass) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "icon" + (extraClass ? " " + extraClass : ""));
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    ICONS[name].forEach(function (d) {
      var path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });
    return svg;
  }

  function storage() {
    try {
      return window.localStorage;
    } catch (e) {
      return null;
    }
  }

  function save() {
    var s = storage();
    var ok = s ? L.saveAttempt(s, attempt) : false;
    if (ok !== storageOk) {
      storageOk = ok;
      var strip = document.getElementById("strip");
      if (strip) strip.hidden = storageOk;
    }
  }

  function say(message) {
    live.textContent = "";
    window.setTimeout(function () {
      live.textContent = message;
    }, 50);
  }

  function plural(n, word) {
    return n + " " + word + (n === 1 ? "" : "s");
  }

  function count() {
    return paper.questions.length;
  }

  function answeredCount() {
    return paper.questions.filter(function (q) {
      return attempt.answers[q.index];
    }).length;
  }

  function flaggedCount() {
    return paper.questions.filter(function (q) {
      return attempt.flags[q.index];
    }).length;
  }

  function anyDialogOpen() {
    return Boolean(document.querySelector("dialog[open]"));
  }

  /* A confirm box built on the browser's own <dialog>: focus trap and Esc for free. */
  function openModal(opts) {
    var dialog = el(
      "dialog",
      { class: "modal", "aria-labelledby": "modal-title" },
      el("h2", { id: "modal-title", text: opts.title }),
      opts.body,
      el(
        "div",
        { class: "modal-actions" },
        el("button", {
          class: "btn btn-outline",
          type: "button",
          text: opts.cancel,
          onclick: function () {
            dialog.close();
          },
        }),
        el("button", {
          class: "btn " + (opts.danger ? "btn-danger" : "btn-primary"),
          type: "button",
          text: opts.confirm,
          onclick: function () {
            dialog.close();
            opts.onConfirm();
          },
        })
      )
    );
    dialog.addEventListener("close", function () {
      dialog.remove();
    });
    document.body.appendChild(dialog);
    dialog.showModal();
    return dialog;
  }

  function closeDialogs() {
    Array.prototype.forEach.call(
      document.querySelectorAll("dialog[open]"),
      function (d) {
        d.close();
      }
    );
  }

  /* ---- theme ------------------------------------------------------------ */

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  }

  function themeButton() {
    var btn = el("button", { class: "icon-btn", type: "button" });
    function paint() {
      var dark = currentTheme() === "dark";
      btn.replaceChildren(icon(dark ? "sun" : "moon"));
      btn.setAttribute(
        "aria-label",
        dark ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        /* theme just will not be remembered */
      }
      paint();
    });
    paint();
    return btn;
  }

  function brand() {
    return el(
      "h1",
      { class: "brand" },
      el("span", { class: "brand-mark", "aria-hidden": "true" }),
      el("span", {
        class: "brand-text",
        text: paper ? paper.title : "Glasgow Neuro Mock",
      })
    );
  }

  /* ---- question text, tables and highlights ------------------------------ */

  var regionText = new WeakMap();

  function paintRegion(node) {
    var q = Number(node.getAttribute("data-q"));
    var region = Number(node.getAttribute("data-hl-region"));
    var text = regionText.get(node) || "";
    var ranges = (attempt && attempt.highlights[q]) || [];
    var parts = L.segmentText(text, ranges, region).map(function (seg) {
      if (!seg.mark) return document.createTextNode(seg.text);
      return el("mark", {
        class: "hl",
        "data-start": seg.start,
        title: "Tap to remove highlight",
        text: seg.text,
      });
    });
    node.replaceChildren.apply(node, parts);
  }

  function repaintQuestion(q) {
    Array.prototype.forEach.call(
      document.querySelectorAll('[data-hl-region][data-q="' + q + '"]'),
      paintRegion
    );
  }

  function renderStem(q) {
    var region = 0;
    function regionNode(tag, cls, text) {
      var node = el(tag, {
        class: cls,
        "data-hl-region": region,
        "data-q": q.index,
      });
      regionText.set(node, text);
      paintRegion(node);
      region += 1;
      return node;
    }
    var wrap = el("div", { class: "stem" });
    L.parseStem(q.stem).forEach(function (block) {
      if (block.type === "prose") {
        wrap.appendChild(regionNode("p", "stem-p", block.text));
        return;
      }
      var cols = Math.max.apply(
        null,
        [1].concat(
          block.rows.map(function (r) {
            return r.length;
          })
        )
      );
      var tbody = el("tbody");
      block.rows.forEach(function (row) {
        var tr = el("tr");
        for (var c = 0; c < cols; c += 1) {
          tr.appendChild(regionNode("td", null, row[c] || ""));
        }
        tbody.appendChild(tr);
      });
      wrap.appendChild(
        el(
          "div",
          { class: "data-panel" },
          block.header
            ? regionNode("div", "data-panel-head", block.header)
            : null,
          el("table", null, tbody)
        )
      );
    });
    return wrap;
  }

  function stemPreview(q) {
    var blocks = L.parseStem(q.stem);
    for (var i = 0; i < blocks.length; i += 1) {
      if (blocks[i].type === "prose") return blocks[i].text;
    }
    return "";
  }

  function offsetIn(regionNode, node, offset) {
    var r = document.createRange();
    r.selectNodeContents(regionNode);
    r.setEnd(node, offset);
    return r.toString().length;
  }

  /* The current text selection, cut into one slice per region it touches. */
  function selectionSlices() {
    var sel = document.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return [];
    var range = sel.getRangeAt(0);
    var out = [];
    Array.prototype.forEach.call(
      document.querySelectorAll("[data-hl-region]"),
      function (node) {
        try {
          if (!range.intersectsNode(node)) return;
          var bounds = document.createRange();
          bounds.selectNodeContents(node);
          var s = bounds.comparePoint(range.startContainer, range.startOffset);
          var e = bounds.comparePoint(range.endContainer, range.endOffset);
          if (s === 1 || e === -1) return;
          var start =
            s === -1
              ? 0
              : offsetIn(node, range.startContainer, range.startOffset);
          var end =
            e === 1
              ? (node.textContent || "").length
              : offsetIn(node, range.endContainer, range.endOffset);
          if (end > start) {
            out.push({
              q: Number(node.getAttribute("data-q")),
              region: Number(node.getAttribute("data-hl-region")),
              start: start,
              end: end,
            });
          }
        } catch (err) {
          /* a selection reaching outside the page: ignore that region */
        }
      }
    );
    return out;
  }

  function applySlices(slices) {
    if (!attempt || !slices.length) return;
    var touched = {};
    slices.forEach(function (s) {
      attempt.highlights[s.q] = L.addRange(attempt.highlights[s.q] || [], {
        region: s.region,
        start: s.start,
        end: s.end,
      });
      touched[s.q] = true;
    });
    save();
    var sel = document.getSelection();
    if (sel) sel.removeAllRanges();
    Object.keys(touched).forEach(repaintQuestion);
  }

  // Mouse: releasing a drag highlights at once (as Stethbank does).
  // Touch: selecting text brings up a Highlight button, because on a phone the
  // selection is made with handles and there is no single "release" moment.
  var lastPointer = "mouse";
  var pendingSlices = [];
  var hlButton = null;
  var hlHideTimer = 0;

  function hideHlButton() {
    if (hlButton) hlButton.hidden = true;
    pendingSlices = [];
  }

  function showHlButton() {
    var sel = document.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    var rect = sel.getRangeAt(0).getBoundingClientRect();
    if (!hlButton) {
      hlButton = el(
        "button",
        { class: "hl-btn", type: "button", hidden: true },
        icon("marker"),
        "Highlight"
      );
      // Keep the selection alive while the button is pressed.
      hlButton.addEventListener("pointerdown", function (e) {
        e.preventDefault();
      });
      hlButton.addEventListener("click", function () {
        var slices = pendingSlices;
        hideHlButton();
        applySlices(slices);
      });
      document.body.appendChild(hlButton);
    }
    hlButton.hidden = false;
    var w = hlButton.offsetWidth || 130;
    var h = hlButton.offsetHeight || 40;
    var top = rect.bottom + 14;
    if (top + h > window.innerHeight - 8) top = Math.max(8, rect.top - h - 56);
    var left = rect.left + rect.width / 2 - w / 2;
    left = Math.max(8, Math.min(window.innerWidth - w - 8, left));
    hlButton.style.top = top + "px";
    hlButton.style.left = left + "px";
  }

  document.addEventListener("pointerdown", function (e) {
    lastPointer = e.pointerType || "mouse";
  });

  document.addEventListener("pointerup", function (e) {
    if ((e.pointerType || "mouse") !== "mouse") return;
    window.setTimeout(function () {
      applySlices(selectionSlices());
    }, 0);
  });

  document.addEventListener("selectionchange", function () {
    if (lastPointer === "mouse") return;
    window.clearTimeout(hlHideTimer);
    var slices = selectionSlices();
    if (slices.length) {
      pendingSlices = slices;
      showHlButton();
    } else {
      // A short grace period, so a tap on the button still finds its slices.
      hlHideTimer = window.setTimeout(hideHlButton, 350);
    }
  });

  document.addEventListener("click", function (e) {
    var mark = e.target && e.target.closest ? e.target.closest("mark.hl") : null;
    if (!mark || !attempt) return;
    var sel = document.getSelection();
    if (sel && !sel.isCollapsed) return;
    var node = mark.closest("[data-hl-region]");
    if (!node) return;
    var q = Number(node.getAttribute("data-q"));
    attempt.highlights[q] = L.removeRangeAt(
      attempt.highlights[q] || [],
      Number(node.getAttribute("data-hl-region")),
      Number(mark.getAttribute("data-start"))
    );
    save();
    repaintQuestion(q);
  });

  /* ---- image ------------------------------------------------------------- */

  function renderImage(q) {
    if (!q.image) return null;
    var alt = q.imageCaption || "Image for this question";
    return el(
      "figure",
      { class: "qimage" },
      el(
        "button",
        {
          class: "qimage-btn",
          type: "button",
          "aria-label": "Enlarge image",
          onclick: function () {
            openLightbox(q);
          },
        },
        el("img", { src: q.image, alt: alt }),
        el("span", { class: "qimage-zoom" }, icon("zoom"))
      ),
      q.imageCaption ? el("figcaption", { text: q.imageCaption }) : null
    );
  }

  function openLightbox(q) {
    var dialog = el(
      "dialog",
      { class: "lightbox", "aria-label": q.imageCaption || "Question image" },
      el("img", { src: q.image, alt: q.imageCaption || "Question image" }),
      q.imageCaption ? el("p", { text: q.imageCaption }) : null,
      el("button", { class: "sr-only", type: "button", text: "Close image" })
    );
    dialog.addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("close", function () {
      dialog.remove();
    });
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  /* ---- an option row ----------------------------------------------------- */

  function optionRow(opts) {
    var revealed = Boolean(opts.review);
    var row = el("div", {
      class:
        "option" +
        (opts.state ? " is-" + opts.state : "") +
        (opts.excluded ? " is-excluded" : ""),
    });
    var main = el(
      "button",
      {
        class: "option-main",
        type: "button",
        disabled: revealed,
        "aria-pressed": revealed ? null : String(opts.state === "selected"),
        onclick: function (e) {
          e.currentTarget.blur();
          if (opts.onChoose) opts.onChoose();
        },
      },
      el("span", { class: "option-letter", text: opts.letter }),
      el("span", { class: "option-text", text: opts.text }),
      opts.mark
        ? el(
            "span",
            { class: "option-mark" },
            opts.state === "correct"
              ? icon("check")
              : opts.state === "wrong"
                ? icon("close")
                : null,
            opts.mark
          )
        : !revealed && opts.numberKey
          ? el("kbd", { class: "kbd", "aria-hidden": "true", text: opts.numberKey })
          : null
    );
    row.appendChild(main);
    if (!revealed && opts.onExclude) {
      row.appendChild(
        el(
          "button",
          {
            class: "option-x",
            type: "button",
            "aria-label":
              (opts.excluded ? "Restore option " : "Cross out option ") +
              opts.letter,
            "aria-pressed": String(Boolean(opts.excluded)),
            onclick: function (e) {
              e.currentTarget.blur();
              opts.onExclude();
            },
          },
          icon("close")
        )
      );
    }
    return row;
  }

  /* ---- start screen ------------------------------------------------------ */

  function renderStart() {
    screen = "start";
    stopTimer();
    var minutes = Math.round(paper.durationSeconds / 60);
    app.replaceChildren(
      el(
        "main",
        { class: "start" },
        el(
          "div",
          { class: "start-inner" },
          el(
            "p",
            { class: "start-eyebrow" },
            el("span", { class: "brand-mark", "aria-hidden": "true" }),
            "Single best answer mock"
          ),
          el("h1", { class: "start-title", text: paper.title }),
          el(
            "div",
            { class: "start-facts" },
            el("span", { class: "fact", text: plural(count(), "question") }),
            el("span", { class: "fact", text: plural(minutes, "minute") }),
            el("span", { class: "fact", text: "1 mark each" }),
            paper.sample
              ? el("span", { class: "fact fact-sample", text: "Sample paper" })
              : null
          ),
          el(
            "div",
            { class: "start-card" },
            el("h2", { text: "Before you start" }),
            el(
              "ul",
              { class: "start-list" },
              el("li", {
                text: "The countdown begins when you press Start and cannot be paused. The paper submits itself when time runs out.",
              }),
              el("li", {
                text: "Tap an option to choose it. Tap the ✕ beside an option to cross it out.",
              }),
              el("li", {
                text: "Select any part of a question to highlight it. Tap a highlight to remove it.",
              }),
              el("li", {
                text: "Flag questions you want to come back to, and use the question grid to jump between them.",
              }),
              el("li", {
                text: "Your progress is saved on this device, so refreshing the page will not lose it.",
              })
            )
          ),
          el(
            "form",
            {
              class: "start-form",
              novalidate: true,
              onsubmit: function (e) {
                e.preventDefault();
                startAttempt();
              },
            },
            paper.collectEmail
              ? el(
                  "div",
                  { class: "field" },
                  el("label", { for: "email", text: "Your email address" }),
                  el("input", {
                    id: "email",
                    name: "email",
                    type: "email",
                    inputmode: "email",
                    autocomplete: "email",
                    autocapitalize: "off",
                    spellcheck: "false",
                    maxlength: "254",
                    required: true,
                    "aria-describedby": "start-fine email-error",
                  }),
                  el("p", {
                    class: "field-error",
                    id: "email-error",
                    role: "alert",
                    hidden: true,
                  })
                )
              : null,
            paper.consent
              ? el(
                  "fieldset",
                  { class: "consent", id: "consent" },
                  el("legend", { text: paper.consent.question }),
                  el(
                    "div",
                    { class: "consent-opts" },
                    ["Yes", "No"].map(function (answer) {
                      return el(
                        "label",
                        { class: "consent-opt" },
                        el("input", {
                          type: "radio",
                          name: "consent",
                          value: answer,
                          onchange: function () {
                            document.getElementById("consent-error").hidden = true;
                          },
                        }),
                        el("span", { text: answer })
                      );
                    })
                  ),
                  el("p", {
                    class: "field-error",
                    id: "consent-error",
                    role: "alert",
                    hidden: true,
                  })
                )
              : null,
            el(
              "div",
              { class: "start-actions" },
              el(
                "button",
                { class: "btn btn-primary btn-lg", type: "submit" },
                "Start the mock",
                icon("arrowRight")
              )
            )
          ),
          el("p", { class: "start-fine", id: "start-fine", text: startNotice() })
        )
      )
    );
    window.scrollTo(0, 0);
  }

  /* Says plainly where a person's data goes, for each way the paper can be set up. */
  function startNotice() {
    if (paper.resultsUrl) {
      return (
        (paper.collectEmail ? "Your email, answers, score" : "Your answers, score") +
        " and feedback are sent to the Glasgow Neuro committee when you finish." +
        (paper.feedback.length
          ? paper.feedback.length > 1
            ? " You will see your score and the explanations after a few feedback questions."
            : " You will see your score and the explanations after a short feedback question."
          : " You will see your score and the explanations as soon as you submit.")
      );
    }
    if (paper.collectEmail || paper.feedback.length) {
      return "Trial mode: results are not being sent anywhere yet. Everything stays on this device.";
    }
    return "Nothing you enter leaves this device. You will see your score and the explanations as soon as you submit.";
  }

  function startAttempt() {
    var email = "";
    if (paper.collectEmail) {
      var input = document.getElementById("email");
      var error = document.getElementById("email-error");
      email = input ? input.value.trim() : "";
      if (!L.validEmail(email)) {
        error.textContent = email
          ? "That does not look like an email address. Check it and try again."
          : "Enter your email address to start.";
        error.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
    }
    var consent = "";
    if (paper.consent) {
      var picked = document.querySelector('input[name="consent"]:checked');
      consent = picked ? picked.value : "";
      if (!consent) {
        var consentError = document.getElementById("consent-error");
        consentError.textContent = "Choose Yes or No to start.";
        consentError.hidden = false;
        document.querySelector('input[name="consent"]').focus();
        return;
      }
    }
    attempt = L.newAttempt(paper, Date.now(), { email: email, consent: consent });
    ui.hideMode = false;
    ui.shownFor = null;
    save();
    renderExam();
  }

  /* ---- exam screen ------------------------------------------------------- */

  function currentQuestion() {
    return paper.questions[attempt.index];
  }

  function renderExam() {
    screen = "exam";
    lastRemaining = null;

    var timer = el(
      "span",
      { class: "timer", id: "timer", role: "timer", "aria-label": "Time remaining" },
      icon("clock"),
      el("span", { id: "timer-text" })
    );

    var panelToggle = el(
      "button",
      {
        class: "icon-btn panel-toggle",
        id: "panel-toggle",
        type: "button",
        onclick: function () {
          ui.panelOpen = !ui.panelOpen;
          syncPanelToggle();
        },
      },
      icon("panel")
    );

    var gridBtn = el("button", {
      class: "grid-btn",
      id: "grid-btn",
      type: "button",
      onclick: openSheet,
    });

    app.replaceChildren(
      el(
        "header",
        { class: "topbar exam-topbar" },
        el(
          "div",
          { class: "topbar-inner" },
          brand(),
          el(
            "div",
            { class: "topbar-right" },
            timer,
            el(
              "div",
              { class: "topbar-progress", "aria-hidden": "true" },
              el("span", { id: "progress-fill" })
            ),
            el("span", { class: "counter", id: "counter" }),
            gridBtn,
            themeButton(),
            panelToggle
          )
        )
      ),
      el(
        "div",
        { class: "strip-wrap" },
        el("p", {
          class: "strip",
          id: "strip",
          role: "status",
          hidden: storageOk,
          text: "This browser is not saving your progress. Do not refresh or close this page until you have submitted.",
        })
      ),
      el(
        "div",
        { class: "exam-body", id: "exam-body" },
        el("main", { id: "question-col" }),
        el(
          "aside",
          { class: "panel-col", "aria-label": "Question grid" },
          el("div", { class: "panel-card", id: "panel" })
        )
      )
    );

    syncPanelToggle();
    renderQuestion();
    renderPanel();
    updateHeader();
    startTimer();
    window.scrollTo(0, 0);
  }

  function syncPanelToggle() {
    var body = document.getElementById("exam-body");
    var btn = document.getElementById("panel-toggle");
    if (!body || !btn) return;
    body.classList.toggle("is-panel-closed", !ui.panelOpen);
    btn.setAttribute("aria-pressed", String(ui.panelOpen));
    btn.setAttribute(
      "aria-label",
      ui.panelOpen ? "Hide the question grid" : "Show the question grid"
    );
  }

  function updateHeader() {
    var n = attempt.index + 1;
    document.getElementById("counter").textContent = "Q" + n + " / " + count();
    document.getElementById("progress-fill").style.width =
      (n / count()) * 100 + "%";
    var gridBtn = document.getElementById("grid-btn");
    gridBtn.replaceChildren(icon("grid"), answeredCount() + "/" + count());
    gridBtn.setAttribute(
      "aria-label",
      "Open the question grid. " + answeredCount() + " of " + count() + " answered."
    );
  }

  function optionsVisible(q) {
    return !ui.hideMode || ui.shownFor === q.index;
  }

  function renderOptions(q) {
    if (!optionsVisible(q)) {
      return el(
        "div",
        { class: "hidden-box", id: "options" },
        el("p", { text: "Options hidden. Decide your answer first." }),
        el(
          "button",
          {
            class: "show-btn",
            type: "button",
            onclick: function () {
              ui.shownFor = q.index;
              swapOptions();
            },
          },
          icon("eye"),
          "Show options"
        )
      );
    }
    var chosen = attempt.answers[q.index];
    var excluded = attempt.excluded[q.index] || {};
    var list = el("div", {
      class: "options",
      id: "options",
      role: "group",
      "aria-label": "Answer options",
    });
    q.options.forEach(function (o, i) {
      list.appendChild(
        optionRow({
          letter: o.letter,
          text: o.text,
          state: o.letter === chosen ? "selected" : "",
          excluded: Boolean(excluded[o.letter]),
          numberKey: i + 1,
          onChoose: function () {
            choose(o.letter);
          },
          onExclude: function () {
            toggleExclude(o.letter);
          },
        })
      );
    });
    return list;
  }

  function swapOptions() {
    var old = document.getElementById("options");
    if (old) old.replaceWith(renderOptions(currentQuestion()));
  }

  function renderQuestion() {
    var q = currentQuestion();
    var col = document.getElementById("question-col");
    var isLast = attempt.index === count() - 1;
    var flagged = Boolean(attempt.flags[q.index]);

    var meta = el("div", { class: "meta-line" });
    ["Q" + (q.index + 1) + " of " + count(), "SBA", "1 mark"].forEach(function (text, i) {
      if (i > 0) meta.appendChild(el("span", { class: "dot", text: "·" }));
      meta.appendChild(el("span", { text: text }));
    });

    var recall = el(
      "button",
      {
        class: "toggle",
        type: "button",
        "aria-pressed": String(ui.hideMode),
        onclick: function () {
          ui.hideMode = !ui.hideMode;
          ui.shownFor = null;
          renderQuestion();
        },
      },
      icon(ui.hideMode ? "eyeOff" : "eye"),
      "Recall mode: " + (ui.hideMode ? "on" : "off")
    );

    var actions = el(
      "div",
      { class: "actionbar" },
      el(
        "button",
        {
          class: "btn btn-outline",
          type: "button",
          disabled: attempt.index === 0,
          "aria-label": "Previous question",
          onclick: function () {
            goTo(attempt.index - 1);
          },
        },
        icon("arrowLeft"),
        el("span", { class: "btn-label-wide", text: "Previous" }),
        el("kbd", { class: "kbd", "aria-hidden": "true", text: "←" })
      ),
      el(
        "button",
        {
          class: "btn btn-ghost" + (flagged ? " is-on" : ""),
          type: "button",
          "aria-pressed": String(flagged),
          onclick: toggleFlag,
        },
        icon("flag"),
        el("span", { text: flagged ? "Flagged" : "Flag" }),
        el("kbd", { class: "kbd", "aria-hidden": "true", text: "F" })
      ),
      el("span", { class: "spacer" }),
      isLast
        ? el("button", {
            class: "btn btn-primary",
            type: "button",
            text: "Submit exam",
            onclick: confirmSubmit,
          })
        : el(
            "button",
            {
              class: "btn btn-primary",
              type: "button",
              onclick: function () {
                goTo(attempt.index + 1);
              },
            },
            "Next",
            icon("arrowRight"),
            el("kbd", { class: "kbd", "aria-hidden": "true", text: "↵" })
          )
    );

    col.replaceChildren(
      meta,
      el(
        "div",
        { class: "question" },
        renderStem(q),
        renderImage(q),
        recall,
        renderOptions(q)
      ),
      actions
    );
  }

  function panelContent() {
    var grid = el("div", { class: "qgrid" });
    paper.questions.forEach(function (q) {
      var answered = Boolean(attempt.answers[q.index]);
      var flagged = Boolean(attempt.flags[q.index]);
      var current = q.index === attempt.index;
      var label =
        "Go to question " +
        (q.index + 1) +
        (answered ? ", answered" : ", not answered") +
        (flagged ? ", flagged" : "");
      grid.appendChild(
        el("button", {
          class:
            "cell" +
            (answered ? " is-answered" : "") +
            (flagged ? " is-flagged" : "") +
            (current ? " is-current" : ""),
          type: "button",
          "aria-label": label,
          "aria-current": current ? "true" : null,
          text: String(q.index + 1),
          onclick: function () {
            closeDialogs();
            goTo(q.index);
          },
        })
      );
    });

    return el(
      "div",
      { class: "panel" },
      el("p", { class: "label", text: "Exam · " + count() + " SBA" }),
      grid,
      el(
        "div",
        { class: "legend" },
        el(
          "div",
          { class: "legend-row" },
          el("span", { class: "swatch swatch-answered" }),
          el("span", { text: "Answered" }),
          el("span", { class: "mono", text: String(answeredCount()) })
        ),
        el(
          "div",
          { class: "legend-row" },
          el("span", { class: "swatch swatch-flagged" }),
          el("span", { text: "Flagged" }),
          el("span", { class: "mono", text: String(flaggedCount()) })
        )
      ),
      el(
        "div",
        { class: "statrow" },
        el("span", { text: "Answered" }),
        el("span", { text: answeredCount() + " / " + count() })
      ),
      el("p", { class: "panel-hint", text: "No verdicts until you submit." }),
      el(
        "div",
        { class: "panel-submit" },
        el("button", {
          class: "btn btn-primary",
          type: "button",
          text: "Submit exam",
          onclick: confirmSubmit,
        })
      )
    );
  }

  function renderPanel() {
    var panel = document.getElementById("panel");
    if (panel) panel.replaceChildren(panelContent());
    var sheetBody = document.getElementById("sheet-body");
    if (sheetBody) sheetBody.replaceChildren(panelContent());
  }

  /* On a phone the grid slides up as a sheet. */
  function openSheet() {
    if (anyDialogOpen()) return;
    var sheet = el(
      "dialog",
      { class: "sheet", "aria-labelledby": "sheet-title" },
      el(
        "div",
        { class: "sheet-head" },
        el("h2", { id: "sheet-title", text: "Questions" }),
        el(
          "div",
          { class: "sheet-tools" },
          themeButton(),
          el(
          "button",
          {
            class: "sheet-close",
            type: "button",
            "aria-label": "Close the question grid",
            onclick: function () {
              sheet.close();
            },
          },
          icon("close")
        ))
      ),
      el("div", { class: "sheet-body", id: "sheet-body" }, panelContent())
    );
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet) sheet.close(); // a tap on the dimmed backdrop
    });
    sheet.addEventListener("close", function () {
      sheet.remove();
    });
    document.body.appendChild(sheet);
    sheet.showModal();
  }

  // The sheet is a phone layout: close it if the window grows to desktop width.
  function onWidthChange() {
    var sheet = document.querySelector("dialog.sheet[open]");
    if (sheet && wide.matches) sheet.close();
  }
  if (wide.addEventListener) wide.addEventListener("change", onWidthChange);
  else if (wide.addListener) wide.addListener(onWidthChange);

  function goTo(i) {
    if (i < 0 || i >= count() || screen !== "exam") return;
    attempt.index = i;
    ui.shownFor = null;
    save();
    renderQuestion();
    renderPanel();
    updateHeader();
    window.scrollTo(0, 0);
    say("Question " + (i + 1) + " of " + count());
  }

  function choose(letter) {
    var q = currentQuestion();
    var valid = q.options.some(function (o) {
      return o.letter === letter;
    });
    if (!valid) return;
    attempt.answers[q.index] = letter;
    save();
    swapOptions();
    renderPanel();
    updateHeader();
  }

  function toggleExclude(letter) {
    var q = currentQuestion();
    var map = Object.assign({}, attempt.excluded[q.index] || {});
    if (map[letter]) delete map[letter];
    else map[letter] = true;
    attempt.excluded[q.index] = map;
    save();
    swapOptions();
  }

  function toggleFlag() {
    var q = currentQuestion();
    if (attempt.flags[q.index]) delete attempt.flags[q.index];
    else attempt.flags[q.index] = true;
    save();
    renderQuestion();
    renderPanel();
  }

  function confirmSubmit() {
    closeDialogs();
    var unanswered = count() - answeredCount();
    var flagged = flaggedCount();
    var body = el(
      "p",
      null,
      "You have answered ",
      el("strong", { text: answeredCount() + " of " + count() }),
      " questions."
    );
    if (unanswered > 0) {
      add(body, [
        " ",
        el("strong", { text: unanswered + " unanswered" }),
        unanswered === 1 ? " question scores zero." : " questions score zero.",
      ]);
    }
    if (flagged > 0) {
      add(body, " " + plural(flagged, "question") + " still flagged.");
    }
    add(body, " You cannot change your answers after submitting.");
    openModal({
      title: "Submit your paper?",
      body: body,
      cancel: "Keep going",
      confirm: "Submit exam",
      onConfirm: function () {
        finish(false);
      },
    });
  }

  function finish(auto) {
    if (!attempt || L.isSubmitted(attempt)) return;
    stopTimer();
    closeDialogs();
    hideHlButton();
    attempt = L.submitAttempt(attempt, Date.now());
    save();
    ui.filter = "all";
    ui.open = {};
    showAfterExam();
    say(
      auto
        ? "Time is up. Your paper has been submitted."
        : "Your paper has been submitted."
    );
  }

  /* ---- countdown --------------------------------------------------------- */

  function tick() {
    if (screen !== "exam" || !attempt) return;
    var remaining = L.remainingSeconds(attempt.deadline, Date.now());
    if (remaining === lastRemaining) return;
    var text = document.getElementById("timer-text");
    var timer = document.getElementById("timer");
    if (text) text.textContent = L.formatClock(remaining);
    if (timer) timer.classList.toggle("is-danger", remaining < DANGER_SECONDS);
    if (
      lastRemaining != null &&
      lastRemaining > DANGER_SECONDS &&
      remaining <= DANGER_SECONDS &&
      remaining > 0
    ) {
      say("Five minutes remaining.");
    }
    lastRemaining = remaining;
    if (remaining <= 0) finish(true);
  }

  function startTimer() {
    stopTimer();
    tick();
    timerId = window.setInterval(tick, 250);
  }

  function stopTimer() {
    if (timerId) window.clearInterval(timerId);
    timerId = 0;
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) tick();
  });
  window.addEventListener("pageshow", tick);

  /* ---- keyboard ---------------------------------------------------------- */

  document.addEventListener("keydown", function (e) {
    if (screen !== "exam" || !attempt) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (anyDialogOpen()) return;
    var tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    var q = currentQuestion();
    var key = e.key;

    if (key === "ArrowLeft") {
      e.preventDefault();
      goTo(attempt.index - 1);
    } else if (key === "ArrowRight") {
      e.preventDefault();
      goTo(attempt.index + 1);
    } else if (key === "Enter") {
      if (tag === "BUTTON" || tag === "A") return; // let the focused control act
      e.preventDefault();
      goTo(attempt.index + 1);
    } else if (key === "f" || key === "F") {
      e.preventDefault();
      toggleFlag();
    } else if (/^[a-eA-E]$/.test(key)) {
      if (optionsVisible(q)) choose(key.toUpperCase());
    } else if (/^[1-5]$/.test(key)) {
      var opt = q.options[Number(key) - 1];
      if (opt && optionsVisible(q)) choose(opt.letter);
    }
  });

  /* ---- feedback and sending results --------------------------------------- */

  function showAfterExam() {
    if (L.stageOf(paper, attempt, Date.now()) === "feedback") renderFeedback();
    else renderReview();
  }

  /*
   * Send this attempt to the committee's sheet. Resolves true once the sheet
   * has confirmed it (or there is nowhere to send to), false if it failed.
   * The sheet files each attempt under its id, so sending twice is harmless.
   */
  function sendResults() {
    var mine = attempt;
    if (!paper.resultsUrl || !mine || mine.sent) return Promise.resolve(true);
    var controller = window.AbortController ? new AbortController() : null;
    var timeout = window.setTimeout(function () {
      if (controller) controller.abort();
    }, 15000);
    return window
      .fetch(paper.resultsUrl, {
        method: "POST",
        // text/plain keeps this a "simple" request, which the sheet accepts
        // from any site without a separate permission check.
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(L.buildSubmission(paper, mine)),
        redirect: "follow",
        signal: controller ? controller.signal : undefined,
      })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (reply) {
        window.clearTimeout(timeout);
        if (!reply || reply.ok !== true) return false;
        mine.sent = true;
        if (mine === attempt) save();
        return true;
      })
      .catch(function () {
        window.clearTimeout(timeout);
        return false;
      });
  }

  /* A result that could not be sent earlier is retried whenever there is a chance. */
  function sendQuietly() {
    if (!attempt || !paper || !paper.resultsUrl || attempt.sent) return;
    if (L.stageOf(paper, attempt, Date.now()) !== "review") return;
    sendResults();
  }
  window.addEventListener("online", sendQuietly);

  function feedbackField(f, values, onChange) {
    if (f.type === "rating") {
      var scale = el("div", { class: "rating" });
      for (var n = f.min; n <= f.max; n += 1) {
        scale.appendChild(
          el(
            "label",
            { class: "rating-opt" },
            el("input", {
              type: "radio",
              name: "fb-" + f.id,
              value: String(n),
              checked: Number(values[f.id]) === n,
              onchange: (function (value) {
                return function () {
                  onChange(f.id, value);
                };
              })(n),
            }),
            el("span", { text: String(n) })
          )
        );
      }
      return el(
        "fieldset",
        { class: "fb-field", id: "fb-" + f.id },
        el("legend", { text: f.label }),
        scale,
        f.lowLabel || f.highLabel
          ? el(
              "div",
              { class: "rating-ends", "aria-hidden": "true" },
              el("span", { text: f.lowLabel }),
              el("span", { text: f.highLabel })
            )
          : null
      );
    }
    var area = el("textarea", {
      id: "fb-input-" + f.id,
      rows: "4",
      maxlength: String(f.maxLength),
      "aria-describedby": f.required ? "fb-hint-" + f.id : null,
      oninput: function (e) {
        onChange(f.id, e.target.value);
      },
    });
    area.value = values[f.id] || "";
    return el(
      "div",
      { class: "fb-field", id: "fb-" + f.id },
      el("label", {
        for: "fb-input-" + f.id,
        text: f.label + (f.required ? "" : " (optional)"),
      }),
      f.required
        ? el("p", {
            class: "fb-hint",
            id: "fb-hint-" + f.id,
            text: "If you have nothing to say, type N/A.",
          })
        : null,
      area
    );
  }

  function renderFeedback() {
    screen = "feedback";
    stopTimer();
    var values = Object.assign({}, attempt.feedback);
    var failures = 0;

    var status = el("p", { class: "fb-status", role: "alert", hidden: true });
    var sendLabel = el("span", { text: "Send and see my score" });
    var sendBtn = el(
      "button",
      { class: "btn btn-primary btn-lg", type: "submit" },
      sendLabel,
      icon("arrowRight")
    );
    var skipBtn = el("button", {
      class: "link",
      type: "button",
      hidden: true,
      text: "See my score now and send later",
      onclick: function () {
        goToScore();
      },
    });

    function goToScore() {
      attempt.feedbackDone = true;
      save();
      renderReview();
    }

    function onChange(id, value) {
      values[id] = value;
      attempt.feedback = Object.assign({}, values);
      save();
      status.hidden = true;
      var field = document.getElementById("fb-" + id);
      if (field) field.classList.remove("is-missing");
    }

    function onSubmit(e) {
      e.preventDefault();
      var missing = L.missingFeedback(paper, values);
      paper.feedback.forEach(function (f) {
        var field = document.getElementById("fb-" + f.id);
        if (field) field.classList.toggle("is-missing", missing.indexOf(f.id) !== -1);
      });
      if (missing.length) {
        status.textContent =
          missing.length === 1
            ? "One question still needs an answer before you can see your score. It is outlined above."
            : missing.length +
              " questions still need an answer before you can see your score. They are outlined above.";
        status.hidden = false;
        var first = document.querySelector(
          "#fb-" + missing[0] + " input, #fb-" + missing[0] + " textarea"
        );
        if (first) {
          first.focus();
          document
            .getElementById("fb-" + missing[0])
            .scrollIntoView({ block: "center" });
        }
        return;
      }
      attempt.feedback = Object.assign({}, values);
      save();
      sendBtn.disabled = true;
      sendLabel.textContent = "Sending…";
      status.hidden = true;
      sendResults().then(function (ok) {
        if (screen !== "feedback") return;
        if (ok) {
          goToScore();
          return;
        }
        failures += 1;
        sendBtn.disabled = false;
        sendLabel.textContent = "Try again";
        status.textContent =
          "We could not send your feedback. Check your connection and try again.";
        status.hidden = false;
        if (failures >= 2) skipBtn.hidden = false;
      });
    }

    app.replaceChildren(
      el(
        "header",
        { class: "topbar" },
        el(
          "div",
          { class: "topbar-inner" },
          brand(),
          el("div", { class: "topbar-right" }, themeButton())
        )
      ),
      el(
        "main",
        { class: "fb-main" },
        el(
          "form",
          { class: "fb-card", novalidate: true, onsubmit: onSubmit },
          el("p", { class: "label", text: "Before you see your score" }),
          el("h2", {
            class: "fb-title",
            text: paper.feedback.length > 3 ? "Feedback" : "Quick feedback",
          }),
          el("p", {
            class: "fb-intro",
            text:
              paper.feedback.length > 1
                ? "Your paper is in. Answer these and your score and the explanations will appear."
                : "Your paper is in. Answer this and your score and the explanations will appear.",
          }),
          paper.feedback.map(function (f) {
            var field = feedbackField(f, values, onChange);
            return f.heading
              ? [el("h3", { class: "fb-heading", text: f.heading }), field]
              : field;
          }),
          status,
          el("div", { class: "fb-actions" }, sendBtn, skipBtn)
        )
      )
    );
    window.scrollTo(0, 0);
  }

  /* ---- review screen ----------------------------------------------------- */

  function renderReview() {
    screen = "review";
    stopTimer();
    sendQuietly();
    var marked = L.markPaper(paper, attempt);

    var when = new Date(attempt.submittedAt).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });
    var subtitle = [
      "Completed " + when,
      plural(marked.total, "question"),
      L.formatClock(marked.takenSeconds) +
        " of " +
        L.formatClock(paper.durationSeconds),
    ].join(" · ");

    function stat(label, value, tone) {
      return el(
        "div",
        { class: "stat" },
        el("div", {
          class: "stat-value" + (tone ? " is-" + tone : ""),
          text: value,
        }),
        el("div", { class: "stat-label", text: label })
      );
    }

    var groupsSection = marked.groups.length
      ? el(
          "section",
          null,
          el("p", { class: "label", text: "By topic" }),
          el(
            "div",
            { class: "groups" },
            marked.groups.map(function (g) {
              return el(
                "div",
                { class: "group-row" },
                el("span", { class: "group-name", text: g.name }),
                el(
                  "div",
                  {
                    class: "bar" + (g.weak ? " is-weak" : ""),
                    role: "img",
                    "aria-label":
                      g.name + ": " + g.correct + " of " + g.total + " correct",
                  },
                  el("span", { style: "width:" + g.percent + "%" })
                ),
                el("span", {
                  class: "group-pct" + (g.weak ? " is-weak" : ""),
                  text: g.percent + "%",
                })
              );
            })
          )
        )
      : null;

    var ribbon = el("div", { class: "ribbon" });
    marked.rows.forEach(function (row) {
      ribbon.appendChild(
        el("button", {
          class: "seg seg-" + row.outcome,
          type: "button",
          title: "Question " + (row.index + 1),
          "aria-label":
            "Question " + (row.index + 1) + ", " + row.outcome + ". Jump to it.",
          onclick: function () {
            focusRow(row.index);
          },
        })
      );
    });

    var mapSection = el(
      "section",
      null,
      el("p", { class: "label", text: "Question map" }),
      ribbon,
      el(
        "div",
        { class: "ribbon-key" },
        el(
          "span",
          null,
          el("span", { class: "ink-good", text: String(marked.correct) }),
          " right · ",
          el("span", { class: "ink-bad", text: String(marked.wrong) }),
          " wrong",
          marked.unanswered > 0 ? " · " + marked.unanswered + " blank" : ""
        ),
        el("span", { text: "tap a segment to jump" })
      )
    );

    app.replaceChildren(
      el(
        "header",
        { class: "topbar" },
        el(
          "div",
          { class: "topbar-inner" },
          brand(),
          el("div", { class: "topbar-right" }, themeButton())
        )
      ),
      el(
        "main",
        { class: "review-main" },
        el(
          "section",
          { class: "summary", "aria-label": "Your result" },
          el(
            "div",
            { class: "summary-head" },
            el("h2", { text: "Your result" }),
            el("p", { text: subtitle })
          ),
          el(
            "div",
            { class: "stats" },
            stat("Score", marked.percent + "%", marked.passed ? "good" : "bad"),
            stat("Correct", marked.correct + "/" + marked.total),
            stat("Misses", String(marked.misses), marked.misses > 0 ? "bad" : "good"),
            stat(
              "Per q",
              marked.perQuestionSeconds != null
                ? marked.perQuestionSeconds + "s"
                : "n/a"
            )
          ),
          el(
            "div",
            { class: "summary-lower" + (groupsSection ? " has-groups" : "") },
            groupsSection,
            mapSection
          )
        ),
        el("section", { class: "rlist", id: "rlist" }),
        el(
          "p",
          { class: "restart" },
          el("button", {
            class: "link",
            type: "button",
            text: "Start a new attempt",
            onclick: confirmRestart,
          })
        )
      )
    );

    renderReviewList(marked);
    window.scrollTo(0, 0);
  }

  function rowMatches(row) {
    if (ui.filter === "wrong") return !row.correct;
    if (ui.filter === "flagged") return row.flagged;
    return true;
  }

  function renderReviewList(marked) {
    marked = marked || L.markPaper(paper, attempt);
    var section = document.getElementById("rlist");
    if (!section) return;

    var filters = [
      { value: "all", label: "All", count: marked.total },
      { value: "wrong", label: "Wrong", count: marked.misses },
      {
        value: "flagged",
        label: "Flagged",
        count: marked.rows.filter(function (r) {
          return r.flagged;
        }).length,
      },
    ];
    var filterBar = el("div", {
      class: "filter",
      role: "group",
      "aria-label": "Filter questions",
    });
    filters.forEach(function (f) {
      filterBar.appendChild(
        el("button", {
          type: "button",
          class: f.value === "wrong" ? "is-wrong" : null,
          "aria-pressed": String(ui.filter === f.value),
          text: f.label + " " + f.count,
          onclick: function () {
            ui.filter = f.value;
            renderReviewList();
          },
        })
      );
    });

    var visible = marked.rows.filter(rowMatches);
    var list;
    if (visible.length === 0) {
      list = el("p", {
        class: "rlist-empty",
        text:
          ui.filter === "flagged"
            ? "No flagged questions."
            : "No wrong answers here.",
      });
    } else {
      list = el("div", { class: "rrows" }, visible.map(reviewRow));
    }

    section.replaceChildren(
      el(
        "div",
        { class: "rlist-head" },
        el("p", { class: "label", text: "Per-question review" }),
        filterBar
      ),
      list
    );
  }

  function reviewRow(row) {
    var q = paper.questions[row.index];
    var open = Boolean(ui.open[row.index]);
    var outcomeWord =
      row.outcome === "correct"
        ? "Correct"
        : row.outcome === "wrong"
          ? "Wrong"
          : "Not answered";

    var head = el(
      "button",
      {
        class: "rrow-head",
        type: "button",
        id: "rrow-head-" + row.index,
        "aria-expanded": String(open),
        onclick: function () {
          if (ui.open[row.index]) delete ui.open[row.index];
          else ui.open[row.index] = true;
          renderReviewList();
          var again = document.getElementById("rrow-head-" + row.index);
          if (again) again.focus();
        },
      },
      el(
        "span",
        { class: "chip chip-" + row.outcome },
        row.outcome === "correct"
          ? icon("check")
          : row.outcome === "wrong"
            ? icon("close")
            : icon("minus"),
        el("span", { class: "sr-only", text: outcomeWord + "." })
      ),
      el(
        "span",
        { class: "rrow-title" },
        el("span", { class: "num", text: row.index + 1 + "." }),
        el("span", { class: "clamp", text: stemPreview(q) })
      ),
      row.flagged
        ? el(
            "span",
            { class: "sr-only", text: "Flagged." }
          )
        : null,
      row.flagged ? icon("flag", "rrow-flag") : null,
      icon("chevron", "rrow-chevron")
    );

    var node = el(
      "div",
      { class: "rrow" + (open ? " is-open" : ""), id: "rrow-" + row.index },
      head
    );
    if (open) node.appendChild(reviewBody(q, row));
    return node;
  }

  function reviewBody(q, row) {
    var options = el("div", { class: "options" });
    q.options.forEach(function (o) {
      var state = "faded";
      var mark = null;
      if (o.correct) {
        state = "correct";
        mark = "Answer";
      } else if (o.letter === row.chosen) {
        state = "wrong";
        mark = "Your pick";
      }
      options.appendChild(
        optionRow({
          review: true,
          letter: o.letter,
          text: o.text,
          state: state,
          mark: mark,
        })
      );
    });

    var verdictText = row.correct
      ? "Correct"
      : row.chosen
        ? "Wrong: you chose " + row.chosen + ", correct is " + q.answer
        : "Not answered: correct is " + q.answer;

    var correctOption = q.options.filter(function (o) {
      return o.correct;
    })[0];
    var others = q.options.filter(function (o) {
      return !o.correct && o.rationale;
    });

    var explain = el(
      "div",
      { class: "explain" },
      el(
        "div",
        { class: "verdict " + (row.correct ? "is-correct" : "is-wrong") },
        icon(row.correct ? "check" : "close"),
        verdictText
      ),
      correctOption && correctOption.rationale
        ? el(
            "section",
            null,
            el("span", { class: "why-label", text: "Why " + q.answer }),
            el("p", { text: correctOption.rationale })
          )
        : null,
      others.length
        ? el(
            "section",
            null,
            el("p", { class: "label", text: "Why not the others" }),
            el(
              "div",
              { class: "others" },
              others.map(function (o) {
                var yours = o.letter === row.chosen;
                return el(
                  "div",
                  { class: "other" + (yours ? " is-yours" : "") },
                  el("span", { class: "other-letter", text: o.letter }),
                  el(
                    "p",
                    null,
                    o.rationale,
                    yours
                      ? el("span", { class: "yours", text: " (your answer)" })
                      : null
                  )
                );
              })
            )
          )
        : null,
      q.summary
        ? el(
            "section",
            { class: "takehome" },
            el("p", { class: "label", text: "Summary" }),
            el("p", { text: q.summary })
          )
        : null
    );

    var meta = el("div", { class: "meta-line" });
    ["Q" + (q.index + 1), "SBA"].concat(q.topic ? [q.topic] : []).forEach(
      function (text, i) {
        if (i > 0) meta.appendChild(el("span", { class: "dot", text: "·" }));
        meta.appendChild(el("span", { text: text }));
      }
    );

    return el(
      "div",
      { class: "rrow-body" },
      meta,
      renderStem(q),
      renderImage(q),
      options,
      explain
    );
  }

  /* From the question map: open that row, scroll to it and flash it. */
  function focusRow(index) {
    var marked = L.markPaper(paper, attempt);
    if (!rowMatches(marked.rows[index])) ui.filter = "all";
    ui.open[index] = true;
    renderReviewList(marked);
    var node = document.getElementById("rrow-" + index);
    if (!node) return;
    var calm =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Focus first: focusing afterwards cancels a smooth scroll that is under way.
    var head = document.getElementById("rrow-head-" + index);
    if (head) head.focus({ preventScroll: true });
    node.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    node.classList.add("is-flash");
    window.setTimeout(function () {
      node.classList.remove("is-flash");
    }, 1500);
  }

  function confirmRestart() {
    openModal({
      title: "Start a new attempt?",
      body: el("p", {
        text: "This clears your answers, highlights and result from this device and takes you back to the start. It cannot be undone.",
      }),
      cancel: "Cancel",
      confirm: "Clear and restart",
      danger: true,
      onConfirm: function () {
        var s = storage();
        if (s) L.clearAttempt(s, paper.id);
        attempt = null;
        ui.open = {};
        ui.filter = "all";
        renderStart();
      },
    });
  }

  /* ---- problem screen ---------------------------------------------------- */

  function renderProblem(errors) {
    screen = "problem";
    app.replaceChildren(
      el(
        "main",
        { class: "problem" },
        el("h1", { text: "The mock could not be loaded" }),
        el(
          "ul",
          null,
          errors.map(function (e) {
            return el("li", { text: e });
          })
        )
      )
    );
  }

  /* ---- start up ---------------------------------------------------------- */

  function boot() {
    var errors = L.validatePaper(window.MOCK_PAPER);
    if (errors.length) {
      renderProblem(errors);
      return;
    }
    paper = L.normalisePaper(window.MOCK_PAPER);
    document.title = paper.title;

    var s = storage();
    storageOk = Boolean(s);
    attempt = s ? L.loadAttempt(s, paper.id) : null;

    if (!attempt) {
      renderStart();
      return;
    }
    attempt.index = Math.min(Math.max(0, attempt.index), count() - 1);
    if (L.isOverdue(attempt, Date.now())) {
      attempt = L.submitAttempt(attempt, Date.now());
      save();
    }
    if (L.isSubmitted(attempt)) showAfterExam();
    else renderExam();
  }

  boot();
})();
