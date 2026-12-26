/* What the app needs outside Claude: the offline cache and the browser's own speech recognition. */
window.ownApp = true;
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
navigator.storage?.persist?.().catch(() => {});
{
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition, subs = {partial: [], final: [], state: []};
  const add = k => h => { subs[k].push(h); return () => { subs[k] = subs[k].filter(x => x !== h); }; }, tell = (k, v) => [...subs[k]].forEach(h => h(v));
  let rec = null, why = "stopped";
  const end = () => { if (!rec) return; rec = null; tell("state", {state: "idle", reason: why}); };
  const dictation = Rec && {
    start({language}) {
      rec = new Rec(); why = "stopped"; Object.assign(rec, {lang: language === "de" ? "de-DE" : language, continuous: true, interimResults: true});
      rec.onstart = () => tell("state", {state: "listening"});
      rec.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) tell(e.results[i].isFinal ? "final" : "partial", {text: e.results[i][0].transcript}); };
      rec.onerror = e => { why = {"not-allowed": "not_granted", "service-not-allowed": "unavailable", network: "unavailable", "audio-capture": "unavailable"}[e.error] || why; };
      rec.onend = end; tell("state", {state: "starting"});
      try { rec.start(); } catch { why = "unavailable"; end(); }
      return Promise.resolve();
    },
    stop: async () => rec?.stop(), active: () => !!rec, onPartial: add("partial"), onFinal: add("final"), onState: add("state")
  };
  window.claude ??= {use: async name => name === "dictation" ? dictation || null : null};
}
