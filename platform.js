/* What the app needs outside Claude: the offline cache, the browser's own speech recognition, a login and the sync. */
window.ownApp = true;
if ("serviceWorker" in navigator) {
  const known = !!navigator.serviceWorker.controller;
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  // A new version shows at once, but never in the middle of an exercise.
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (known && !document.querySelector(".focus, form")) location.reload(); });
}
navigator.storage?.persist?.().catch(() => {});
{
  /* ---------- speech recognition ---------- */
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

  /* ---------- login ----------
     This key is made to be public. What a login may read is decided by the rules in supabase.sql. */
  const URL_ = "https://uknfhkswnuhhuradfkfg.supabase.co", KEY = "sb_publishable_K14vR4Pi3IpfeNRj-bfpng_OX5vA1e7", HERE = location.origin + location.pathname.replace(/index\.html$/, "");
  const read = () => { try { return JSON.parse(localStorage.getItem("zm-auth")); } catch { return null; } };
  const write = s => { try { s ? localStorage.setItem("zm-auth", JSON.stringify(s)) : localStorage.removeItem("zm-auth"); } catch {} };
  const fail = (code, status) => Object.assign(new Error(code), {code, status});
  async function call(path, {method = "POST", body, token, headers} = {}) {
    let r;
    try { r = await fetch(URL_ + path, {method, headers: {apikey: KEY, ...(token ? {Authorization: "Bearer " + token} : {}), ...(body === undefined ? {} : {"Content-Type": "application/json"}), ...headers}, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout?.(20000)}); }
    catch { throw fail("offline"); }
    const text = await r.text(); let j = null; try { j = text ? JSON.parse(text) : null; } catch {}
    if (!r.ok) throw fail(j?.error_code || j?.code || "http_" + r.status, r.status);
    return j;
  }
  const session = j => ({access: j.access_token, refresh: j.refresh_token, until: Date.now() + (j.expires_in || 3600) * 1000, id: j.user?.id, email: j.user?.email});
  const enter = j => { const s = session(j); write(s); return s; };
  let lost = false;
  // Only one tab at a time renews the login, because each renewal works once.
  const alone = fn => navigator.locks ? navigator.locks.request("zm-auth", fn) : fn();
  async function token() {
    const s = read(); if (!s) throw fail("signed_out");
    if (s.until - Date.now() > 60000) return s.access;
    return alone(async () => {
      const now = read(); if (!now) throw fail("signed_out");
      if (now.until - Date.now() > 60000) return now.access;
      try { return enter(await call("/auth/v1/token?grant_type=refresh_token", {body: {refresh_token: now.refresh}})).access; }
      catch (e) { if (e.status === 400 || e.status === 401 || e.status === 403) { lost = true; write({...now, until: 0, refresh: null}); dispatchEvent(new Event("zm-login-lost")); } throw e; }
    });
  }
  // Links in e-mails lead back here with the login in the address.
  let arrived = null;
  if (/(^#|&)(access_token|error)=/.test(location.hash)) {
    const p = new URLSearchParams(location.hash.slice(1));
    history.replaceState(null, "", location.pathname);
    if (p.get("access_token")) {
      arrived = {type: p.get("type"), done: (async () => {
        const access = p.get("access_token"), user = await call("/auth/v1/user", {method: "GET", token: access});
        enter({access_token: access, refresh_token: p.get("refresh_token"), expires_in: +p.get("expires_in") || 3600, user});
      })().catch(() => { arrived.failed = true; })};
    } else arrived = {type: "error", failed: true, done: Promise.resolve()};
  }
  window.account = {
    get user() { const s = read(); return s ? {email: s.email, lost: lost || !s.refresh} : null; },
    get arrived() { return arrived; },
    signIn: async (email, password) => { enter(await call("/auth/v1/token?grant_type=password", {body: {email, password}})); },
    // true: the login is open now. false: the person has to confirm the e-mail first.
    signUp: async (email, password) => {
      const j = await call("/auth/v1/signup?redirect_to=" + encodeURIComponent(HERE), {body: {email, password}});
      if (j?.access_token) { enter(j); return true; }
      if (j?.identities?.length === 0) throw fail("user_already_exists");
      return false;
    },
    recover: email => call("/auth/v1/recover?redirect_to=" + encodeURIComponent(HERE), {body: {email}}),
    setPassword: async password => { await call("/auth/v1/user", {method: "PUT", token: await token(), body: {password}}); arrived = null; },
    signOut: async () => { try { await call("/auth/v1/logout?scope=local", {token: await token()}); } catch {} write(null); }
  };

  /* ---------- sync: the same small interface that the app uses inside Claude ---------- */
  const TABLE = "/rest/v1/progress", eq = v => "eq." + encodeURIComponent(v);
  const rows = new Map();   // what the server has, as far as this device knows: key, version, data
  let heard = null, first = true, line = Promise.resolve();
  const inLine = fn => { const p = line.then(fn, fn); line = p.catch(() => {}); return p; };
  const rest = async (query, o = {}) => call(TABLE + query, {method: "GET", ...o, token: await token()});
  const tellApp = () => heard?.({metadata: {fromCache: false, hasPendingWrites: false}, docs: [...rows].map(([id, r]) => ({id, data: () => r.data}))});
  async function pull() {
    const list = [];
    for (let from = 0; ; from += 1000) { const part = await rest(`?select=key,version&order=key&limit=1000&offset=${from}`); list.push(...part); if (part.length < 1000) break; }
    const there = new Map(list.map(r => [r.key, r.version])), news = list.filter(r => rows.get(r.key)?.version !== r.version).map(r => r.key);
    let changed = first || news.length > 0;
    for (let i = 0; i < news.length; i += 60) (await rest(`?select=key,version,data&key=in.(${news.slice(i, i + 60).map(k => encodeURIComponent(`"${k}"`)).join(",")})`)).forEach(r => rows.set(r.key, {version: r.version, data: r.data}));
    [...rows.keys()].forEach(k => { if (!there.has(k)) { rows.delete(k); changed = true; } });
    first = false;
    if (changed) tellApp();
  }
  const back = {headers: {Prefer: "return=representation"}};
  // A document that another device changed in the meantime is fetched first. The app then merges both and sends again.
  const conflict = async () => { await pull(); throw fail("conflict"); };
  const put = (key, data) => inLine(async () => {
    const old = rows.get(key); let r;
    if (old) r = await rest(`?key=${eq(key)}&version=eq.${old.version}&select=version`, {method: "PATCH", body: {data}, ...back});
    else try { r = await rest("?select=version", {method: "POST", body: {key, data}, ...back}); } catch (e) { if (e.status === 409) return conflict(); throw e; }
    if (!r?.length) return conflict();
    rows.set(key, {version: r[0].version, data});
  });
  const remove = key => inLine(async () => { await rest(`?key=${eq(key)}`, {method: "DELETE"}); rows.delete(key); });
  const sync = () => { if (heard && read()?.refresh && navigator.onLine !== false && !document.hidden) inLine(pull).catch(() => {}); };
  addEventListener("online", sync); document.addEventListener("visibilitychange", sync); setInterval(sync, 90000);
  setInterval(() => { if (first) sync(); }, 10000);
  const list = {limit: () => list, onSnapshot(cb) { heard = cb; sync(); return () => { heard = null; }; }, doc: key => ({set: data => put(key, data), delete: () => remove(key)})};
  const db = {collection: () => list}, user = {id: async () => read()?.id ?? null};
  window.claude ??= {use: async name => {
    if (name === "dictation") return dictation || null;
    if (name !== "db" && name !== "user") return null;
    await arrived?.done;
    return read()?.id ? (name === "db" ? db : user) : null;
  }};
}
