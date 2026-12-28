// Moves small JSON records between phones and the restaurant's screens.
// Two public MQTT brokers are used at once, so one being down does not stop orders. Pages in the
// same browser also share through localStorage, so the demo works with no internet at all.
// DEMO ONLY: public brokers are open to anyone. A real restaurant needs its own private backend.
const Bus = (() => {
  const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  const KEEP = 12 * 3600, PRE = SHOP.room + ':', ROOT = `wasla-menu/${SHOP.room}/`;
  const seen = new Map(), subs = new Set(), clients = [];
  let onRecord = () => {}, onNet = () => {}, staff = false;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  const wanted = key => [...subs].some(s => s === key || (s.endsWith('+') && key.startsWith(s.slice(0, -1))));

  function take(key, rec, save) {
    if (!rec || typeof rec !== 'object' || !wanted(key)) return;
    const old = seen.get(key), rev = Number(rec.rev) || 0;
    if (old && rev <= old.rev) {
      // a phone that was offline can deliver an old copy late: staff put the newer one back
      if (staff && rev < old.rev) send(key, old);
      return;
    }
    if (Date.now() - rec.at > KEEP * 1000) return;
    seen.set(key, rec);
    if (save) store.set(PRE + key, rec);
    onRecord(key, rec);
  }
  function send(key, rec) {
    const body = JSON.stringify(rec);
    return Promise.any(clients.map(c => new Promise((ok, no) =>
      c.publish(ROOT + key, body, { qos: 1, retain: true, properties: { messageExpiryInterval: KEEP } }, e => e ? no(e) : ok()))));
  }
  const online = () => clients.some(c => c.connected);

  return {
    store, online,
    start(opts) {
      onRecord = opts.onRecord; onNet = opts.onNet || onNet; staff = !!opts.staff;
      opts.subs.forEach(s => subs.add(s));
      addEventListener('storage', e => {
        if (e.key?.startsWith(PRE) && e.newValue) try { take(e.key.slice(PRE.length), JSON.parse(e.newValue)); } catch {}
      });
      this.replay();
      if (typeof mqtt === 'undefined' || window.NO_NET) return onNet(false);
      for (const url of window.BROKERS || BROKERS) {
        const c = mqtt.connect(url, { protocolVersion: 5, clientId: 'wm' + Math.random().toString(36).slice(2, 12), reconnectPeriod: 3000, connectTimeout: 9000, keepalive: 30 });
        clients.push(c);
        c.on('connect', () => { subs.forEach(s => c.subscribe(ROOT + s, { qos: 1 })); onNet(true); });
        c.on('close', () => onNet(online()));
        c.on('error', () => {});
        c.on('message', (t, m) => { if (m.length && m.length < 20000) try { take(t.slice(ROOT.length), JSON.parse(m)); } catch {} });
      }
    },
    replay() {
      try {
        for (const k of Object.keys(localStorage)) if (k.startsWith(PRE)) {
          const r = store.get(k);
          if (!r || Date.now() - r.at > KEEP * 1000) localStorage.removeItem(k); else take(k.slice(PRE.length), r);
        }
      } catch {}
    },
    watch(key) { if (subs.has(key)) return; subs.add(key); clients.forEach(c => c.connected && c.subscribe(ROOT + key, { qos: 1 })); },
    // resolves once a broker has the record (or at once when only this browser is involved)
    put(key, rec) { this.watch(key); take(key, rec, true); return clients.length ? send(key, rec) : Promise.resolve(); },
    get: key => seen.get(key),
  };
})();
