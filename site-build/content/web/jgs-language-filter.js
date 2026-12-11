(function (root) {
  "use strict";
  var BLOCKED_WORDS = new Set([
    "fuck", "fucking", "fucked", "motherfucker", "motherfuckers", "shit", "shitty",
    "bullshit", "bitch", "bitches", "bitchy", "asshole", "assholes", "bastard", "bastards",
    "dick", "dicks", "dickhead", "cunt", "cunts", "piss", "pissed", "crap", "damn",
    "slut", "whore", "twat", "wanker", "fag", "faggot", "faggots", "retard", "retarded",
    "merde", "putain", "pute", "connard", "connards", "connasse", "salope", "salopes",
    "encule", "encules", "enculee", "enculees", "tabarnak", "tabarnac", "calisse", "calice",
    "crisse", "osti", "ostie", "estie", "foutre", "bordel"
  ]);
  var LEET_MAP = { "0": "o", "@": "a", "4": "a", "3": "e", "1": "i", "!": "i", "|": "i", "5": "s", "$": "s", "7": "t", "8": "b" };
  var ALPHANUMERIC = /[\p{L}\p{N}]/u;

  function normalizeText(value) {
    var source = String(value == null ? "" : value);
    var characters = [];
    var positions = [];
    var offset = 0;
    for (var raw of source) {
      var start = offset;
      offset += raw.length;
      var folded = raw.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
      for (var character of folded) {
        var mapped = LEET_MAP[character] || character;
        for (var output of mapped) {
          if (!/[a-z0-9]/.test(output)) continue;
          characters.push(output);
          positions.push({ start: start, end: offset });
        }
      }
    }
    return { source: source, normalized: characters.join(""), positions: positions };
  }

  function containsOffensiveLanguage(value) {
    var mapped = normalizeText(value);
    for (var word of BLOCKED_WORDS) {
      var from = 0;
      while (from < mapped.normalized.length) {
        var index = mapped.normalized.indexOf(word, from);
        if (index < 0) break;
        var first = mapped.positions[index];
        var last = mapped.positions[index + word.length - 1];
        var before = first ? Array.from(mapped.source.slice(0, first.start)).pop() || "" : "";
        var after = last ? Array.from(mapped.source.slice(last.end))[0] || "" : "";
        if ((!before || !ALPHANUMERIC.test(before)) && (!after || !ALPHANUMERIC.test(after))) return true;
        from = index + Math.max(1, word.length);
      }
    }
    return false;
  }

  function findOffensiveField(fields) {
    for (var pair of Object.entries(fields || {})) {
      if (pair[1] !== undefined && pair[1] !== null && containsOffensiveLanguage(pair[1])) return pair[0];
    }
    return null;
  }

  root.JGSLanguageFilter = Object.freeze({
    containsOffensiveLanguage: containsOffensiveLanguage,
    findOffensiveField: findOffensiveField
  });
})(typeof window !== "undefined" ? window : this);
