// Runs lib/segment/multiclass.{json,bin} on a TensorFlow.js instance that is already loaded (the one inside lib/human),
// and lib/depth/midas_small.{json,bin}, so person parsing and depth need no second inference runtime. The network is MediaPipe's selfie_multiclass_256x256
// (Apache License 2.0); the weights are re-stored as 8-bit per channel. See lib/THIRD_PARTY.txt.
export async function loadGraph(tf, base, onProgress, name = 'multiclass') {
  const g = await fetch(base + name + '.json').then(r => { if (!r.ok) throw new Error(name + '.json ' + r.status); return r.json(); }), buf = await fetchBin(g.parts ? Array.from({ length: g.parts }, (_, i) => base + name + '.' + i + '.bin') : [base + name + '.bin'], g.bytes, onProgress);
  const W = {};
  for (const id in g.weights) {
    const e = g.weights[id], n = e.s.reduce((a, b) => a * b, 1);
    if (e.t === 'f') { W[id] = tf.tensor(new Float32Array(buf, e.o, n), e.s, 'float32'); continue; }
    const ch = e.s[e.ax], lo = new Float32Array(buf, e.m, ch), k = new Float32Array(buf, e.k, ch), q = new Uint8Array(buf, e.o, n), f = new Float32Array(n);
    let step = 1; for (let i = e.ax + 1; i < e.s.length; i++) step *= e.s[i];
    for (let i = 0; i < n; i++) { const c = Math.floor(i / step) % ch; f[i] = lo[c] + q[i] * k[c]; }
    W[id] = tf.tensor(f, e.s, 'float32');
  }
  const last = {}; g.ops.forEach((o, i) => { for (const x of inputs(o)) last[x] = i; }); last[g.output] = 1e9;
  const act = (t, a) => { if (!a) return t; const r = a === 3 ? tf.relu6(t) : tf.relu(t); t.dispose(); return r; };
  const add = (t, b) => { const r = tf.add(t, b); t.dispose(); return r; };
  function run(input) {   // input: [1,256,256,3] in 0..1; returns [1,256,256,6] logits (the caller disposes it)
    const T = { [g.input]: input }, v = i => T[i] || W[i];
    g.ops.forEach((o, i) => {
      const [k, out, a] = o; let r;
      if (k === 'c') r = act(add(tf.conv2d(v(a), W[o[3]], o[5], o[6]), W[o[4]]), o[7]);
      else if (k === 'd') r = act(add(tf.depthwiseConv2d(v(a), W[o[3]], o[5], o[6]), W[o[4]]), o[7]);
      else if (k === '+') r = tf.add(v(a), v(o[3]));
      else if (k === '*') r = tf.mul(v(a), v(o[3]));
      else if (k === 'R') r = tf.relu(v(a));
      else if (k === 'r') r = tf.reshape(v(a), o[3]);
      else if (k === 't') r = tf.transpose(v(a), o[3]);
      else if (k === 's') r = tf.softmax(v(a));
      else if (k === 'S') r = tf.sum(v(a), o[3], true);
      else if (k === 'b') r = tf.image.resizeBilinear(v(a), o[3], false, true);
      else if (k === 'n') r = tf.image.resizeNearestNeighbor(v(a), o[3], false, true);
      else if (k === 'T') r = add(tf.conv2dTranspose(v(a), W[o[3]], o[6], o[5], 'same'), W[o[4]]);
      T[out] = r;
      for (const x of new Set(inputs(o))) if (T[x] && last[x] === i && x !== g.input) { T[x].dispose(); delete T[x]; }
    });
    return T[g.output];
  }
  // Human switches on WEBGL_USE_SHAPES_UNIFORMS; with it this network comes out flat (every pixel the same), so it is off while these shaders are built
  const FLAG = 'WEBGL_USE_SHAPES_UNIFORMS';
  return { classes: g.classes, run(input) { let was = null; try { was = tf.env().getBool(FLAG); if (was) tf.env().set(FLAG, false); } catch (e) { was = null; } try { return run(input); } finally { if (was) tf.env().set(FLAG, true); } } };
}
const inputs = o => o[0] === '+' || o[0] === '*' ? [o[2], o[3]] : [o[2]];
// large weights are stored in parts, so the files can also be uploaded through GitHub's web page
async function fetchBin(urls, total, onProgress) {
  const out = new Uint8Array(total); let at = 0;
  const put = v => { if (at + v.length > total) throw new Error('the model file has an unexpected size'); out.set(v, at); at += v.length; if (onProgress) onProgress(at / total); };
  for (const url of urls) {
    const r = await fetch(url); if (!r.ok) throw new Error(url.split('/').pop() + ' ' + r.status);
    if (!r.body) { put(new Uint8Array(await r.arrayBuffer())); continue; }
    const rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; put(value); }
  }
  if (at !== total) throw new Error('the model file is incomplete');
  return out.buffer;
}
