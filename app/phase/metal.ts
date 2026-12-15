// A small orthographic renderer for a loop of rippling, polished metal.
// The normals reflect a virtual studio with long softboxes and colored walls.
export function renderMetal(canvas: HTMLCanvasElement | OffscreenCanvas, size: number, variant = 0) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { sin, cos, PI, min, max, floor, ceil, sqrt } = Math;
  const tau = PI * 2;
  const U = size > 750 ? 360 : 240;
  const V = U / 2;
  const stride = 7;
  const mesh = new Float32Array(U * V * stride);
  const image = ctx.createImageData(size, size);
  const depth = new Float32Array(size * size).fill(-5);
  const data = image.data;
  const tilt = [0.92, 0.58, 0.42][variant];
  const angle = [-0.69, 0.55, -0.21][variant];
  const c1 = cos(tilt),
    s1 = sin(tilt),
    c2 = cos(angle),
    s2 = sin(angle);
  let left = 9,
    right = -9,
    top = 9,
    bottom = -9;
  for (let i = 0; i < U; i++) {
    const u = (tau * i) / U;
    const su = sin(u),
      cu = cos(u);
    const a = 5 * u,
      b = 3 * u - 0.41;
    const major =
      1 +
      (variant === 2
        ? 0.148 * cos(a)
        : variant === 1
          ? 0.112 * cos(b)
          : 0.035 * sin(u * 3 + 0.3) + 0.025 * cos(4 * u));
    const ridge =
      0.062 * sin(u * 4 + 1.2) +
      0.018 * sin(7 * u) +
      (variant === 2 ? 0.165 * sin(a) : variant === 1 ? 0.414 * sin(b) : 0);
    for (let j = 0; j < V; j++) {
      const v = (tau * j) / V;
      const ring =
        variant === 2
          ? 0.347 + 0.065 * cos(a) + 0.053 * sin(3 * v - a) + 0.009 * sin(7 * v + a)
          : variant === 1
            ? 0.361 + 0.075 * cos(2 * v - b) + 0.017 * cos(9 * v - 3 * u)
            : 0.41 +
              0.02 * cos(3 * u - 1.9) +
              0.047 * sin(9 * u - 4 * v + 0.45 * sin(2 * v - 2 * u)) +
              0.011 * cos(18 * u - 8 * v + 0.7 * sin(2 * u + v)) +
              0.011 * sin(6 * v + 5 * u + 1);
      const r = major + ring * cos(v);
      const x = cu * r,
        y = su * r,
        z = ridge + ring * sin(v);
      const y1 = y * c1 - z * s1;
      const k = (i * V + j) * stride;
      const X = (mesh[k] = c2 * x - s2 * y1);
      const Y = (mesh[k + 1] = s2 * x + c2 * y1);
      mesh[k + 2] = y * s1 + z * c1;
      mesh[k + 6] = 0.8 + 0.2 * cos(v) + 0.07 * sin(v);
      left = min(X, left);
      right = max(X, right);
      top = min(Y, top);
      bottom = max(Y, bottom);
    }
  }
  const scale = (size * 0.98) / max(right - left, bottom - top);
  const cx = (right + left) * 0.5,
    cy = (bottom + top) * 0.5;
  for (let i = 0; i < U; i++) {
    for (let j = 0; j < V; j++) {
      const a = (i * V + j) * stride;
      const b = (((i + 1) % U) * V + j) * stride,
        c = (((i + U - 1) % U) * V + j) * stride;
      const d = (i * V + ((j + 1) % V)) * stride,
        e = (i * V + ((j + V - 1) % V)) * stride;
      const ax = mesh[b] - mesh[c],
        ay = mesh[b + 1] - mesh[c + 1],
        az = mesh[b + 2] - mesh[c + 2];
      const bx = mesh[d] - mesh[e],
        by = mesh[d + 1] - mesh[e + 1],
        bz = mesh[d + 2] - mesh[e + 2];
      mesh[a + 3] = ay * bz - az * by;
      mesh[a + 4] = az * bx - ax * bz;
      mesh[a + 5] = ax * by - ay * bx;
    }
  }
  for (let a = 0; a < mesh.length; a += stride) {
    mesh[a] = (mesh[a] - cx) * scale + size * 0.5;
    mesh[a + 1] = (mesh[a + 1] - cy) * scale + size * 0.5;
  }

  function band(coord: number, spread: number) {
    const f = coord * spread;
    return 1 / (1 + f * f);
  }

  function triangle(a: number, b: number, c: number) {
    const x = mesh[a],
      y = mesh[a + 1],
      z = mesh[a + 2];
    const bx = mesh[b] - x,
      by = mesh[b + 1] - y,
      bz = mesh[b + 2] - z;
    const cx = mesh[c] - x,
      cy = mesh[c + 1] - y,
      cz = mesh[c + 2] - z;
    const area = bx * cy - by * cx;
    if (area <= 0) return;
    const l = ceil(x + min(0, bx, cx)),
      r = floor(x + max(0, bx, cx));
    const t = ceil(y + min(0, by, cy)),
      d = floor(y + max(0, by, cy));
    for (let v = t; v <= d; v++) {
      for (let u = l; u <= r; u++) {
        const wb = ((u - x) * cy - (v - y) * cx) / area;
        const wc = ((v - y) * bx - (u - x) * by) / area;
        const wa = 1 - wb - wc;
        if (wb < -1e-6 || wc < -1e-6 || wa < -1e-6) continue;
        const h = z + wb * bz + wc * cz;
        const index = v * size + u;
        if (depth[index] > h) continue;
        depth[index] = h;
        let nx = mesh[a + 3] * wa + mesh[b + 3] * wb + mesh[c + 3] * wc;
        let ny = mesh[a + 4] * wa + mesh[b + 4] * wb + mesh[c + 4] * wc;
        let nz = mesh[a + 5] * wa + mesh[b + 5] * wb + mesh[c + 5] * wc;
        const len = 1 / sqrt(nx * nx + ny * ny + nz * nz);
        nx *= len;
        ny *= len;
        nz *= len;
        const rx = 2 * nx * nz,
          ry = 2 * ny * nz,
          rz = 2 * nz * nz - 1;
        const stripe = ry + 0.22 * rx - 0.19 * rz + 0.12 * h;
        const strip = stripe + 0.41;
        const wide = band(strip, 5.1);
        const edge = band(strip - 0.12, 58);
        const pearl = band(stripe - 0.33, 10) + band(stripe - 0.27, 74);
        const rim = band(nz - 0.06, 36);
        const glow = band(rz + 0.84, 11) * (1.1 - 0.6 * nx);
        const blue = band(stripe - 0.72, 5.5);
        const violet = band(rx - 0.64, 4.5);
        const specular = band(rx - 0.47 + 0.22 * ry, 70) * 1.5 + band(rx + 0.8 - 0.27 * ry, 43);
        const light = (mesh[a + 6] * 0.85 + 0.19) * (0.95 + 0.12 * h);
        const white = 139 * edge + pearl * 130 + specular * 190 + rim * 189;
        const shade = 3 + white + 141 * wide + 15 * blue;
        const pixel = index * 4;
        data[pixel] = light * (shade + violet * 111 + 37 * glow);
        data[pixel + 1] = light * (shade + wide * 28 + glow * 130 + 31 * blue + violet * 34);
        data[pixel + 2] = light * (shade + 6 + wide * 110 + glow * 240 + 276 * blue + violet * 182);
        data[pixel + 3] = 255;
      }
    }
  }

  for (let i = 0; i < U; i++) {
    for (let j = 0; j < V; j++) {
      const a = (i * V + j) * stride,
        b = (((i + 1) % U) * V + j) * stride;
      const c = (((i + 1) % U) * V + ((j + 1) % V)) * stride,
        d = (i * V + ((j + 1) % V)) * stride;
      triangle(a, b, c);
      triangle(a, c, d);
    }
  }

  canvas.width = canvas.height = size;
  ctx.putImageData(image, 0, 0);
}
