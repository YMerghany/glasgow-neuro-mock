/*
 * Glasgow Neuro Mock: the rules, with no page code in them.
 * Marking, the countdown, saved progress, question-file checks and highlight
 * ranges all live here so they can be tested on their own (see ../tests).
 * Loaded by the page as window.MockLogic and by the tests through require().
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.MockLogic = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var LETTERS = ["A", "B", "C", "D", "E"];
  var STORAGE_PREFIX = "gn-mock:";
  var PASS_PERCENT = 50;

  /* ---- question text ---------------------------------------------------- */

  /*
   * Turn a stem into blocks. Consecutive lines containing " | " become a ruled
   * table; everything else is prose, with blank lines separating paragraphs.
   * A prose line ending in ":" directly above a table becomes its heading.
   */
  function parseStem(text) {
    var lines = String(text || "").split("\n");
    var blocks = [];
    var prose = [];

    function flushProse() {
      var joined = prose.join("\n").trim();
      if (joined) {
        joined.split(/\n\s*\n/).forEach(function (para) {
          var t = para.replace(/\n/g, " ").trim();
          if (t) blocks.push({ type: "prose", text: t });
        });
      }
      prose = [];
    }

    var i = 0;
    while (i < lines.length) {
      if (lines[i].indexOf(" | ") !== -1) {
        var rows = [];
        while (i < lines.length && lines[i].indexOf(" | ") !== -1) {
          rows.push(
            lines[i].split(" | ").map(function (c) {
              return c.trim();
            })
          );
          i += 1;
        }
        var header = null;
        for (var k = prose.length - 1; k >= 0; k -= 1) {
          if (prose[k].trim()) {
            if (/:$/.test(prose[k].trim())) {
              header = prose[k].trim().replace(/:$/, "");
              prose.splice(k, 1);
            }
            break;
          }
        }
        flushProse();
        blocks.push({ type: "panel", header: header, rows: rows });
      } else {
        prose.push(lines[i]);
        i += 1;
      }
    }
    flushProse();
    return blocks;
  }

  /* ---- the questions file ----------------------------------------------- */

  function isText(v) {
    return typeof v === "string" && v.trim() !== "";
  }

  /* Every problem with a paper, as plain sentences. Empty means it is usable. */
  function validatePaper(raw) {
    var errors = [];
    if (!raw || typeof raw !== "object") {
      return ["The questions file did not load."];
    }
    if (!isText(raw.id)) errors.push("The paper has no id.");
    if (!(Number(raw.durationMinutes) > 0)) {
      errors.push("The paper has no time allowed (durationMinutes).");
    }
    if (!Array.isArray(raw.questions) || raw.questions.length === 0) {
      errors.push("The paper has no questions.");
      return errors;
    }
    raw.questions.forEach(function (q, i) {
      var n = "Question " + (i + 1);
      if (!q || typeof q !== "object") {
        errors.push(n + " is empty.");
        return;
      }
      if (q.type && q.type !== "sba") {
        errors.push(n + " is not a single best answer question.");
      }
      if (!isText(q.stem)) errors.push(n + " has no question text.");
      var opts = q.options && typeof q.options === "object" ? q.options : {};
      var letters = Object.keys(opts);
      var bad = letters.filter(function (l) {
        return LETTERS.indexOf(l) === -1;
      });
      if (bad.length) {
        errors.push(n + " has an option that is not lettered A to E.");
      }
      var filled = letters.filter(function (l) {
        return isText(opts[l]);
      });
      if (filled.length < 2) errors.push(n + " needs at least two options.");
      if (filled.length !== letters.length) {
        errors.push(n + " has an empty option.");
      }
      if (!isText(q.answer)) {
        errors.push(n + " has no answer.");
      } else if (!isText(opts[q.answer])) {
        errors.push(n + " has an answer that is not one of its options.");
      }
    });
    return errors;
  }

  /* The shape the page works with: options as an ordered list, A first. */
  function normalisePaper(raw) {
    return {
      id: raw.id,
      title: isText(raw.title) ? raw.title : "Glasgow Neuro Mock",
      durationSeconds: Math.round(Number(raw.durationMinutes) * 60),
      sample: Boolean(raw.sample),
      questions: raw.questions.map(function (q, i) {
        var distractors = q.rationale_distractors || {};
        var options = LETTERS.filter(function (l) {
          return isText(q.options[l]);
        }).map(function (l) {
          var correct = l === q.answer;
          return {
            letter: l,
            text: q.options[l],
            correct: correct,
            rationale: correct
              ? q.rationale_correct || ""
              : distractors[l] || "",
          };
        });
        return {
          index: i,
          stem: q.stem,
          image: q.image || "",
          imageCaption: q.image_caption || "",
          topic: q.topic || "",
          group: q.group || "",
          options: options,
          answer: q.answer,
          summary: q.summary || "",
        };
      }),
    };
  }

  /* ---- the clock -------------------------------------------------------- */

  /* Seconds -> "M:SS", or "H:MM:SS" past an hour. */
  function formatClock(totalSeconds) {
    var s = Math.max(0, Math.floor(totalSeconds));
    var hours = Math.floor(s / 3600);
    var mins = Math.floor((s % 3600) / 60);
    var secs = s % 60;
    var two = function (n) {
      return String(n).padStart(2, "0");
    };
    if (hours > 0) return hours + ":" + two(mins) + ":" + two(secs);
    return mins + ":" + two(secs);
  }

  /* Whole seconds left, never negative. Always worked out from the finish time. */
  function remainingSeconds(deadlineMs, nowMs) {
    return Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000));
  }

  /* ---- an attempt ------------------------------------------------------- */

  function newAttempt(paper, nowMs) {
    return {
      paperId: paper.id,
      startedAt: nowMs,
      deadline: nowMs + paper.durationSeconds * 1000,
      index: 0,
      answers: {},
      flags: {},
      excluded: {},
      highlights: {},
      submittedAt: null,
    };
  }

  function isSubmitted(attempt) {
    return Boolean(attempt && attempt.submittedAt);
  }

  /* True once the finish time has passed on an attempt still in progress. */
  function isOverdue(attempt, nowMs) {
    return Boolean(attempt) && !isSubmitted(attempt) && nowMs >= attempt.deadline;
  }

  /*
   * Close an attempt. The time taken can never exceed the time allowed: a
   * paper reopened after its finish time is treated as submitted at that time.
   */
  function submitAttempt(attempt, nowMs) {
    var at = Math.min(nowMs, attempt.deadline);
    var copy = Object.assign({}, attempt);
    copy.submittedAt = at;
    return copy;
  }

  /* ---- marking ---------------------------------------------------------- */

  function markPaper(paper, attempt) {
    var rows = paper.questions.map(function (q) {
      var chosen = attempt.answers[q.index] || "";
      return {
        index: q.index,
        chosen: chosen,
        correct: chosen !== "" && chosen === q.answer,
        flagged: Boolean(attempt.flags[q.index]),
        outcome:
          chosen === "" ? "unanswered" : chosen === q.answer ? "correct" : "wrong",
      };
    });
    var total = rows.length;
    var correct = rows.filter(function (r) {
      return r.correct;
    }).length;
    var percent = total > 0 ? Math.round((100 * correct) / total) : 0;
    var taken =
      attempt.submittedAt != null
        ? Math.max(0, Math.round((attempt.submittedAt - attempt.startedAt) / 1000))
        : null;
    return {
      rows: rows,
      total: total,
      correct: correct,
      misses: total - correct,
      wrong: rows.filter(function (r) {
        return r.outcome === "wrong";
      }).length,
      unanswered: rows.filter(function (r) {
        return r.outcome === "unanswered";
      }).length,
      percent: percent,
      passed: percent >= PASS_PERCENT,
      takenSeconds: taken,
      perQuestionSeconds:
        taken != null && total > 0 ? Math.round(taken / total) : null,
      groups: groupBreakdown(paper, rows),
    };
  }

  /* Score per topic group, in the order groups first appear. Empty if unused. */
  function groupBreakdown(paper, rows) {
    var order = [];
    var byName = {};
    paper.questions.forEach(function (q, i) {
      if (!q.group) return;
      if (!byName[q.group]) {
        byName[q.group] = { name: q.group, correct: 0, total: 0 };
        order.push(q.group);
      }
      byName[q.group].total += 1;
      if (rows[i].correct) byName[q.group].correct += 1;
    });
    return order.map(function (name) {
      var g = byName[name];
      g.percent = g.total > 0 ? Math.round((100 * g.correct) / g.total) : 0;
      g.weak = g.percent < PASS_PERCENT;
      return g;
    });
  }

  /* ---- highlights ------------------------------------------------------- */
  /* A range is character offsets into one region (a paragraph or table cell). */

  /* Add a range, joining it to any range in the same region it overlaps or touches. */
  function addRange(ranges, incoming) {
    var merged = {
      region: incoming.region,
      start: incoming.start,
      end: incoming.end,
    };
    if (!(merged.end > merged.start)) return (ranges || []).slice();
    var rest = [];
    (ranges || []).forEach(function (r) {
      var touches =
        r.region === merged.region &&
        r.start <= merged.end &&
        r.end >= merged.start;
      if (touches) {
        merged = {
          region: merged.region,
          start: Math.min(r.start, merged.start),
          end: Math.max(r.end, merged.end),
        };
      } else {
        rest.push(r);
      }
    });
    rest.push(merged);
    rest.sort(function (a, b) {
      return a.region - b.region || a.start - b.start;
    });
    return rest;
  }

  /* Remove the range that contains `offset` in `region`. */
  function removeRangeAt(ranges, region, offset) {
    return (ranges || []).filter(function (r) {
      return !(r.region === region && r.start <= offset && offset <= r.end);
    });
  }

  /*
   * Cut one region's text into plain and highlighted pieces, in order.
   * Ranges that fall outside the text are clipped or dropped, never trusted.
   */
  function segmentText(text, ranges, region) {
    var len = text.length;
    var mine = (ranges || [])
      .filter(function (r) {
        return r.region === region;
      })
      .map(function (r) {
        return {
          start: Math.max(0, Math.min(len, r.start)),
          end: Math.max(0, Math.min(len, r.end)),
        };
      })
      .filter(function (r) {
        return r.end > r.start;
      })
      .sort(function (a, b) {
        return a.start - b.start;
      });
    var out = [];
    var pos = 0;
    mine.forEach(function (r) {
      if (r.start < pos) return; // overlapping leftovers: skip
      if (r.start > pos) out.push({ text: text.slice(pos, r.start), mark: false });
      out.push({ text: text.slice(r.start, r.end), mark: true, start: r.start });
      pos = r.end;
    });
    if (pos < len) out.push({ text: text.slice(pos), mark: false });
    return out;
  }

  /* ---- saved progress --------------------------------------------------- */

  function storageKey(paperId) {
    return STORAGE_PREFIX + paperId;
  }

  /* The saved attempt for this paper, or null. Never throws. */
  function loadAttempt(storage, paperId) {
    try {
      var rawText = storage.getItem(storageKey(paperId));
      if (!rawText) return null;
      var a = JSON.parse(rawText);
      if (!a || a.paperId !== paperId) return null;
      if (typeof a.startedAt !== "number" || typeof a.deadline !== "number") {
        return null;
      }
      a.answers = a.answers || {};
      a.flags = a.flags || {};
      a.excluded = a.excluded || {};
      a.highlights = a.highlights || {};
      a.index = Number(a.index) || 0;
      a.submittedAt = a.submittedAt || null;
      return a;
    } catch (e) {
      return null;
    }
  }

  /* Save an attempt. Returns false if the device refused. */
  function saveAttempt(storage, attempt) {
    try {
      storage.setItem(storageKey(attempt.paperId), JSON.stringify(attempt));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clearAttempt(storage, paperId) {
    try {
      storage.removeItem(storageKey(paperId));
      return true;
    } catch (e) {
      return false;
    }
  }

  return {
    LETTERS: LETTERS,
    PASS_PERCENT: PASS_PERCENT,
    parseStem: parseStem,
    validatePaper: validatePaper,
    normalisePaper: normalisePaper,
    formatClock: formatClock,
    remainingSeconds: remainingSeconds,
    newAttempt: newAttempt,
    isSubmitted: isSubmitted,
    isOverdue: isOverdue,
    submitAttempt: submitAttempt,
    markPaper: markPaper,
    addRange: addRange,
    removeRangeAt: removeRangeAt,
    segmentText: segmentText,
    storageKey: storageKey,
    loadAttempt: loadAttempt,
    saveAttempt: saveAttempt,
    clearAttempt: clearAttempt,
  };
});
