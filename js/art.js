// Pictures by Johan Meuris for Stellarium, Free Art License (https://artlibre.org/licence/lal/en/).
// Originals: https://github.com/Stellarium/stellarium/tree/master/skycultures/modern. See THIRD_PARTY.md.
// Constellation pictures, pinned to the real stars and drawn with WebGL so they bend with the sky.
const Art = (() => {
  const N = 14, ALIAS = { Pup: 'Car', Vel: 'Car' }, c = document.createElement('canvas'), tex = {}; let gl = null, prog, loc, count, data = null, asked = null, ready = () => { };
  function init() {
    gl = c.getContext('webgl', { premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true }); if (!gl) return;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p;uniform mat3 M;uniform vec3 F,R,U;uniform vec2 c,wh;uniform float s;varying vec2 t;varying float d;void main(){t=p;vec3 v=normalize(M*vec3(p,1.));d=dot(v,F);float k=s/max(1.+d,.02);vec2 q=c+k*vec2(dot(v,R),-dot(v,U));gl_Position=vec4(q.x/wh.x*2.-1.,1.-q.y/wh.y*2.,0.,1.);}'));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 t;varying float d;uniform sampler2D x;uniform float a;uniform vec3 col;void main(){if(d<-.35)discard;float l=min(1.,texture2D(x,t).r*1.7)*a;gl_FragColor=vec4(col*l,l);}'));
    gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl = null; return; }
    gl.useProgram(prog); loc = {}; for (const u of ['M', 'F', 'R', 'U', 'c', 'wh', 's', 'a', 'col', 'x']) loc[u] = gl.getUniformLocation(prog, u);
    const v = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) v.push((i + a) / N, (j + b) / N); count = v.length / 2;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); const p = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; for (const k in tex) delete tex[k]; }); c.addEventListener('webglcontextrestored', () => { init(); ready(); });
  function load(done) { // the pictures are fetched only when first needed
    if (done) ready = done;
    return asked = asked || fetch('data/art.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { init(); if (!gl) throw 0; for (const k in d) { const m = d[k].m; d[k].v = (u, w) => { const v = [0, 1, 2].map(i => m[i * 3] * u + m[i * 3 + 1] * w + m[i * 3 + 2]), n = Math.hypot(...v); return v.map(x => x / n); }; d[k].mid = d[k].v(.5, .5); d[k].rad = Math.max(...[[0, 0], [1, 0], [0, 1], [1, 1]].map(p => { const q = d[k].v(...p); return Math.acos(Math.min(1, q[0] * d[k].mid[0] + q[1] * d[k].mid[1] + q[2] * d[k].mid[2])); })); } data = d; }).catch(e => { asked = null; throw e; });
  }
  function texture(k) { // null until the picture has been decoded
    if (k in tex) return tex[k]; tex[k] = null; const im = new Image();
    im.onload = () => { if (!gl) return; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); tex[k] = t; clearTimeout(texture.t); texture.t = setTimeout(() => ready(), 30); };
    im.src = 'data:image/webp;base64,' + data[k].d; return null;
  }
  // view: F, R, U = forward, right, up as J2000 vectors; s = scale; x, y = centre on the canvas
  function paint(g, w, h, view, alpha, only, bright) {
    if (!data || !gl) return; const d = g.getTransform().a, W = Math.round(w * d), H = Math.round(h * d); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform3fv(loc.F, view.F); gl.uniform3fv(loc.R, view.R); gl.uniform3fv(loc.U, view.U); gl.uniform1f(loc.s, view.s); gl.uniform2f(loc.c, view.x, view.y); gl.uniform2f(loc.wh, w, h);
    let any = false; for (const k of only || Object.keys(data)) {
      const o = data[k]; if (!o) continue; const e = Math.min(1, view.F[0] * o.mid[0] + view.F[1] * o.mid[1] + view.F[2] * o.mid[2]); if (!only) { const far = Math.acos(Math.max(-1, e)) - o.rad; if (far > 1.9 || (far > 0 && 2 * Math.tan(far / 2) * view.s / 2 > Math.hypot(w, h))) continue; }
      const t = texture(k); if (!t) continue; const m = o.m, b = bright === k; gl.uniformMatrix3fv(loc.M, false, [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]);
      gl.uniform1f(loc.a, Math.min(1, alpha * (b ? 1.8 : 1))); gl.uniform3fv(loc.col, b ? [1, .82, .72] : [.66, .9, .88]); gl.bindTexture(gl.TEXTURE_2D, t); gl.drawArrays(gl.TRIANGLES, 0, count); any = true;
    }
    if (any) g.drawImage(c, 0, 0, w, h);
  }
  return { load, paint, key: k => ALIAS[k] || k, get: k => data && data[ALIAS[k] || k], onReady(f) { ready = f; }, warm(k) { if (data && gl) texture(ALIAS[k] || k); } };
})();
