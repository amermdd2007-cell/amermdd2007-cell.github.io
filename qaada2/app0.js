// التخزين على نفس الجهاز
const store = { get(k, d) { try { return JSON.parse(localStorage['qaada2:' + k]) ?? d; } catch { return d; } }, set(k, v) { try { localStorage['qaada2:' + k] = JSON.stringify(v); return true; } catch { return false; } } };
