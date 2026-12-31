/* الغرفة: كل ضو مصوّر لحاله (4 شموس، السما، اللمبة) والمتصفح بيخلطهم حسب الساعة وبيلوّن القماش */
const LAY = ['s1', 's2', 's3', 's4', 'sky', 'lamp'], lin = h => [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; });
// hour, four suns, sun colour, sky strength and colour, lamp, exposure
const HOURS = [[6, [.5, 0, 0, 0], '#ff9d5c', .3, '#a9b4e6', .35, .7], [8, [1, 0, 0, 0], '#ffdcae', .8, '#ffffff', 0, .5], [11, [0, 1, 0, 0], '#fff1dc', 1.05, '#ffffff', 0, .35], [14.5, [0, 0, 1, 0], '#ffedd2', 1, '#ffffff', 0, .38], [17.3, [0, 0, 0, 1], '#ffb566', .55, '#eadcec', .08, .62], [18.6, [0, 0, 0, .28], '#ff7f3c', .26, '#8f9be8', .55, .8], [20, [0, 0, 0, 0], '#ff7f3c', .09, '#5f86e0', 1, .82], [23, [0, 0, 0, 0], '#ff7f3c', .05, '#5f86e0', .92, .74]].map(k => [k[0], k[1], lin(k[2]), k[3], lin(k[4]), k[5], k[6]]);
const mixv = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
function lights(h) { let i = HOURS.findIndex(k => k[0] >= h); if (i < 0) i = HOURS.length - 1; if (!i) i = 1; const A = HOURS[i - 1], B = HOURS[i], q = Math.max(0, Math.min(1, (h - A[0]) / (B[0] - A[0]))), k = q * q * (3 - 2 * q), n = (a, b) => a + (b - a) * k, sc = mixv(A[2], B[2], k), sk = n(A[3], B[3]), kc = mixv(A[4], B[4], k), l = n(A[5], B[5]);
  return { c: [...mixv(A[1], B[1], k).map(s => sc.map(x => x * s)), kc.map(x => x * sk), lin('#ffd1a0').map(x => x * l)], e: 2 ** n(A[6], B[6]) }; }
// pictures travel in packs: one json file holds a set of them
const packs = {}, pack = n => packs[n] ||= fetch(`img/${n}.json${VER}`).then(r => { if (!r.ok) throw r.status; return r.json(); }).catch(e => { delete packs[n]; throw e; });
const picture = async (n, k) => { const m = new Image(); m.src = (await pack(n))[k]; await m.decode(); return m; };
const IW = 4.9, IH = 4.49, ZC = .92;   // metres the picture covers at the sofa, and the height at its middle
const Room = {
  cache: new Map(), hour: 17.3, view: [2.45, ZC, 3], tint: [lin('#8a402d'), lin('#8a402d')], wipe: 1, cur: null,
  init(cv) {
    this.cv = cv; const g = this.g = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!g) return false;
    const names = [...LAY.map(l => 'a_' + l), 'a_m', ...LAY.map(l => 'b_' + l), 'b_m'], S = p => LAY.map((l, i) => `c[${i}]*D(${p}_${l},q)*X[${i}]`).join('+');
    const vs = '#version 300 es\nin vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}', fs = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform vec4 r;uniform vec3 c[6];uniform float e,w,on;uniform vec4 k;uniform vec3 t0,t1;uniform vec2 sofa;${names.map(n => `uniform sampler2D ${n};`).join('')}
const float X[6]=float[6](1.8,1.8,1.8,1.8,1.2,3.);
vec3 D(sampler2D s,vec2 q){return pow(texture(s,q).rgb,vec3(2.4));}
vec3 A(vec2 q){return ${S('a')};}
vec3 B(vec2 q){return ${S('b')};}
vec3 agx(vec3 x){x=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859)*x;x=clamp((log2(max(x,1e-10))+12.47393)/16.5,0.,1.);vec3 a=x*x,b=a*a;x=15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;x=pow(clamp(x,0.,1.),vec3(1.28));float l=dot(x,vec3(.2126,.7152,.0722));x=pow(clamp(l+(x-l)*1.02,0.,1.),vec3(2.2));
x=clamp(mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405)*x,0.,1.);return mix(1.055*pow(x,vec3(1./2.4))-.055,x*12.92,step(x,vec3(.0031308)));}
void main(){vec2 q=vec2(mix(r.x,r.z,v.x),mix(r.y,r.w,1.-v.y));vec3 x=A(q);float m=texture(a_m,q).r;
if(on>.5){vec2 d=(q-k.xy)/(k.zw-k.xy);if(d.x>0.&&d.y>0.&&d.x<1.&&d.y<1.){float n=texture(b_m,d).r;x=mix(x,B(d),n);m=max(m,n);}}
float s=smoothstep(0.,.18,w*1.18-clamp((q.x-sofa.x)/(sofa.y-sofa.x),0.,1.));vec3 t=mix(t0,t1,s)/.503;x*=mix(vec3(1),t,m);
x=agx(x*e);x+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;o=vec4(x,1);}`;
    const P = this.P = g.createProgram(); for (const [ty, src] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) { const s = g.createShader(ty); g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS) && !g.isContextLost()) console.error(g.getShaderInfoLog(s)); g.attachShader(P, s); }
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const a = g.getAttribLocation(P, 'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    names.forEach((n, i) => g.uniform1i(g.getUniformLocation(P, n), i)); this.u = n => (this.U ||= {})[n] ||= g.getUniformLocation(P, n); this.blank = this.tex(new ImageData(1, 1)); return true;
  },
  tex(im) { const g = this.g, t = g.createTexture(); g.activeTexture(g.TEXTURE15); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); return t; },
  // one set = six lights and a fabric mask. Only the last few stay in memory
  load(dir) {
    const c = this.cache; if (c.has(dir)) { const v = c.get(dir); c.delete(dir); c.set(dir, v); return v; }
    const [x, y] = dir.split('/'), f = x === 'close' ? 'close-' + y : y ? x + '-cloth' : x, p = Promise.all([...LAY, 'mask'].map(l => picture(f, x !== 'close' && y ? y + '/' + l : l))).then(L => L.map(m => this.tex(m))); p.catch(() => c.delete(dir)); c.set(dir, p);
    while (c.size > 6) { const [k, v] = c.entries().next().value; c.delete(k); v.then(T => setTimeout(() => { if (!c.has(k) && this.cur?.a !== T && this.cur?.b !== T) T.forEach(t => this.g.deleteTexture(t)); }, 1500), () => {}); } return p;
  },
  async show(sku, kind, close) { const id = this.want = sku + kind + !!close, a = this.load(close ? 'close/' + kind : sku), b = !close && kind !== 'linen' ? this.load(sku + '/' + kind) : null; let A, B; try { [A, B] = await Promise.all([a, b]); } catch { return false; } if (this.want !== id) return false; const first = !this.cur; if (!first && this.curId !== id) this.ghost(); this.cur = { a: A, b: B, close }; this.curId = id; const k = SPEC[sku].crop, w = SPEC[sku].w; this.crop = [k[0], 1 - k[3], k[2], 1 - k[1]]; this.span = close ? [0, 1] : [.5 - w / 2 / IW, .5 + w / 2 / IW]; return true; },
  // the picture that was there fades away over the new one
  ghost() { if (calm) return; const c = this.cv, n = document.createElement('canvas'); n.width = c.width; n.height = c.height; n.className = 'ghost'; this.draw(); n.getContext('2d').drawImage(c, 0, 0); c.after(n); requestAnimationFrame(() => requestAnimationFrame(() => n.classList.add('off'))); setTimeout(() => n.remove(), 700); },
  color(hex, now) { const t = lin(hex); if (now || calm) { this.tint = [t, t]; this.wipe = 1; return this.ask(); } this.tint = [this.wipe > .5 ? this.tint[1] : this.tint[0], t]; this.wipe = 0; clearTimeout(this.wt); const t0 = performance.now(), me = this.wm = {}, f = n => { if (this.wm !== me) return; const k = Math.min(1, (n - t0) / 750); this.wipe = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; this.ask(); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); },
  size() { const c = this.cv, d = Math.min(2.5, devicePixelRatio || 1), w = Math.round(c.offsetWidth * d), h = Math.round(c.offsetHeight * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } },
  ask() { if (this.raf) return; this.raf = requestAnimationFrame(() => { this.raf = 0; this.draw(); }); },
  draw() {
    const g = this.g, C = this.cur; if (!g || !C || !this.cv.offsetWidth) return; this.size(); const u = this.u, L = lights(this.hour), as = this.cv.width / this.cv.height; g.viewport(0, 0, this.cv.width, this.cv.height);
    let r; if (C.close) { const fw = Math.min(1, as), fh = Math.min(1, 1 / as), w = fw === 1 ? 1 : fw, h = fw === 1 ? fh : 1, y = Math.min(1 - h, .08); r = [.5 - w / 2, y, .5 + w / 2, y + h]; }
    else { let [x, z, w] = this.view; w = Math.min(w, IW, IH * as * 1.16); const h = w / as; const x0 = Math.max(0, Math.min(IW - w, x - w / 2)), y0 = Math.max(0, Math.min(IH - h, IH / 2 + ZC - z - h / 2)); r = [x0 / IW, y0 / IH, (x0 + w) / IW, (y0 + h) / IH]; }
    g.uniform4fv(u('r'), r); g.uniform3fv(u('c'), L.c.flat()); g.uniform1f(u('e'), L.e); g.uniform1f(u('w'), this.wipe); g.uniform3fv(u('t0'), this.tint[0]); g.uniform3fv(u('t1'), this.tint[1]); g.uniform1f(u('on'), C.b ? 1 : 0); g.uniform4fv(u('k'), this.crop); g.uniform2fv(u('sofa'), this.span);
    for (let i = 0; i < 7; i++) { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, C.a[i]); g.activeTexture(g.TEXTURE7 + i); g.bindTexture(g.TEXTURE_2D, C.b ? C.b[i] : this.blank); } g.drawArrays(g.TRIANGLES, 0, 3);
  },
};
/* the cut-out pictures (shelf, from above, through the door) get the same fabric colour */
const AGX = (() => { const a = [.856627, .137319, .111898, .095121, .761242, .076799, .048252, .101439, .811302], b = [1.1271, -.14133, -.14133, -.110607, 1.157824, -.110607, -.016494, -.016494, 1.251936], cv = new Float32Array(1025), out = new Uint8ClampedArray(4097);
  for (let i = 0; i <= 1024; i++) { const x = i / 1024, y = 15.5 * x ** 6 - 40.14 * x ** 5 + 31.96 * x ** 4 - 6.868 * x ** 3 + .4298 * x * x + .1191 * x - .00232; cv[i] = Math.max(0, Math.min(1, y)) ** 2.816; } for (let i = 0; i <= 4096; i++) { const x = i / 4096; out[i] = 255 * (x <= .0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - .055); }
  const f = x => cv[Math.max(0, Math.min(1024, (Math.log2(x + 1e-6) + 12.47393) * 62.0606)) | 0], q = x => out[Math.max(0, Math.min(1, x)) * 4096 | 0];
  return (r, g, l, d, i) => { const x = f(a[0] * r + a[3] * g + a[6] * l), y = f(a[1] * r + a[4] * g + a[7] * l), z = f(a[2] * r + a[5] * g + a[8] * l); d[i] = q(b[0] * x + b[3] * y + b[6] * z); d[i + 1] = q(b[1] * x + b[4] * y + b[7] * z); d[i + 2] = q(b[2] * x + b[5] * y + b[8] * z); }; })();
const DEC = Float32Array.from({ length: 256 }, (_, i) => (i / 255) ** 2.4 * 1.2), pics = {};
const pic = n => pics[n] ||= picture(/_q/.test(n) ? 'shelf' : /^(p_|d_|floor)/.test(n) ? 'props' : n.split('_')[0] + '-cut', n).catch(e => { delete pics[n]; throw e; });
async function sprite(n, hex, gain = 1.12) { const [m, k] = await Promise.all([pic(n), hex ? pic(n + '_m') : null]), w = m.naturalWidth, h = m.naturalHeight, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); let K; if (k) { g.drawImage(k, 0, 0); K = g.getImageData(0, 0, w, h).data; g.clearRect(0, 0, w, h); } g.drawImage(m, 0, 0); const I = g.getImageData(0, 0, w, h), d = I.data, t = hex ? lin(hex).map(x => x / .503 - 1) : [0, 0, 0];
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const q = K ? K[i] / 255 : 0; AGX(DEC[d[i]] * (1 + t[0] * q) * gain, DEC[d[i + 1]] * (1 + t[1] * q) * gain, DEC[d[i + 2]] * (1 + t[2] * q) * gain, d, i); } g.putImageData(I, 0, 0); return c; }
