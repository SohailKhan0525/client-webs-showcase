// A single swept ribbon. The renderer and offline preview use the same
// parametric surface, simulated studio lights, and object-space occlusion.
type Vec = [number, number, number];
const { sin, cos, sqrt, pow, PI, max, min, abs } = Math;
const turn = 2 * PI;
function norm([x, y, z]: Vec): Vec {
  const d = 1 / (Math.hypot(x, y, z) || 1);
  return [x * d, y * d, z * d];
}
function cross(a: Vec, b: Vec): Vec {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function path(t: number): Vec {
  return [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.05 * sin(3 * t)];
}
function bevel(x: number) {
  return Math.sign(x) * pow(abs(x), 0.6);
}
const loops = 360,
  sides = 116,
  stride = 8;
export const initialView: Vec = [0.26, -0.19, -0.46];

export function createRibbon() {
  const buffer = new Float32Array(loops * sides * stride);
  const indices = new Uint16Array(loops * sides * 6);
  const ring = Array.from({ length: 48 }, (_, i) => path((i * turn) / 48));
  const at = (i: number, j: number) => (((i + loops) % loops) * sides + ((j + sides) % sides)) * stride;
  let count = 0;
  for (let i = 0; i < loops; i++) {
    const t = (i * turn) / loops,
      c = path(t);
    const tangent = norm([cos(t) + 4 * cos(2 * t), -sin(t) + 4 * sin(2 * t), -3.15 * cos(3 * t)]);
    const n = norm([-tangent[1], tangent[0], 0]),
      b = cross(tangent, n);
    const twist = 0.46 + 2 * t + 0.38 * sin(3 * t + 0.56);
    for (let j = 0; j < sides; j++) {
      const v = ((j + 0.5) * turn) / sides;
      const w = 0.98 * bevel(cos(v)),
        h = 0.435 * bevel(sin(v));
      const p = w * cos(twist) - h * sin(twist),
        q = h * cos(twist) + w * sin(twist);
      const k = at(i, j);
      for (let d = 0; d < 3; d++) buffer[k + d] = c[d] + n[d] * p + b[d] * q;
      buffer[k + 7] = cos(v);
      const a = k / stride,
        f = at(i + 1, j) / stride,
        g = at(i + 1, j + 1) / stride,
        l = at(i, j + 1) / stride;
      indices[count++] = a;
      indices[count++] = g;
      indices[count++] = f;
      indices[count++] = a;
      indices[count++] = l;
      indices[count++] = g;
    }
  }
  const delta = (k: number, l: number): Vec => [
    buffer[k] - buffer[l],
    buffer[k + 1] - buffer[l + 1],
    buffer[k + 2] - buffer[l + 2],
  ];
  for (let i = 0; i < loops; i++)
    for (let j = 0; j < sides; j++) {
      const k = at(i, j);
      const [nx, ny, nz] = norm(
        cross(delta(at(i, j + 1), at(i, j - 1)), delta(at(i + 1, j), at(i - 1, j))),
      );
      buffer[k + 3] = nx;
      buffer[k + 4] = ny;
      buffer[k + 5] = nz;
      let occlusion = 0;
      for (const center of ring) {
        const x = center[0] - buffer[k],
          y = center[1] - buffer[k + 1],
          z = center[2] - buffer[k + 2];
        const length = x * x + y * y + z * z;
        occlusion += max(0, x * nx + y * ny + z * nz) / ((length + 0.34) * sqrt(length + 0.01));
      }
      buffer[k + 6] = Math.exp(-occlusion * 0.22);
    }
  return { buffer, indices };
}

const lights = 512;
const band = (d: number, w: number) => 1 / (1 + (d * w) ** 2);
export function studio() {
  const data = new Uint8ClampedArray(lights * lights * 4);
  for (let j = 0; j < lights; j++)
    for (let i = 0; i < lights; i++) {
      const x = (i / (lights - 1)) * 2 - 1,
        y = (j / (lights - 1)) * 2 - 1;
      const z = sqrt(max(0, 1 - x * x - y * y));
      const rx = 2 * x * z,
        ry = 2 * y * z,
        rz = 2 * z * z - 1;
      const v = ry + rx * 0.28 + rz * 0.13;
      const sky = band(v - 0.61, 3.5);
      const key = band(v - 0.48, 15) * 0.78 + band(v - 0.56, 56) * 0.8;
      const fill = band(rx - rz * 0.33 + 0.35, 5);
      const rim = band(z - 0.22, 10);
      const white =
        key * (0.35 + 0.68 * abs(rx)) +
        band(rx + 0.66 - 0.45 * ry, 36) * 0.66 +
        band(v + 0.59, 45) * 0.62 +
        band(rx + 0.32 * ry - 0.67, 48) * 0.88 +
        band(z - 0.11, 28) * 0.85;
      const pearl = band(v + 0.85, 5) * (0.24 + 0.76 * abs(rx)) + sky * 0.6;
      const blue = band(v + 0.21, 5.4) * 1.12 + fill * 0.28 + sky * 0.62 + rim;
      const p = (j * lights + i) * 4;
      data[p] = 3 + blue * 8 + pearl * 112 + white * 308 + rim * 46;
      data[p + 1] = 3 + blue * 60 + pearl * 175 + white * 275 + rim * 75;
      data[p + 2] = 8 + blue * 201 + pearl * 153 + white * 290 + rim * 82;
      data[p + 3] = 255;
    }
  return new Uint8Array(data.buffer);
}
function rotate([a, b, c]: Vec) {
  const x = cos(a),
    u = sin(a),
    y = cos(b),
    v = sin(b),
    z = cos(c),
    w = sin(c);
  return new Float32Array([
    y * z,
    y * w,
    -v,
    u * v * z - x * w,
    u * v * w + x * z,
    u * y,
    x * v * z + u * w,
    x * v * w - u * z,
    x * y,
  ]);
}

const vertex = `
  attribute vec3 pos, normal;
  attribute float ao, edge;
  uniform mat3 model;
  varying vec3 n;
  varying float light, side, wave;
  void main() {
    vec3 p = model * pos;
    n=model*normal;
    light=ao*(.978+.045*p.z);
    side=edge;
    wave=clamp(.5+.09*p.x+.05*p.y+.04*pos.z,0.,1.);
    gl_Position=vec4((p.xy+vec2(0.,.13))*.249,-p.z*.20,1.);
  }`;
const fragment = `
  precision highp float;
  varying vec3 n;
  varying float light, side, wave;
  uniform float finish;
  uniform sampler2D room;
  void main() {
    vec3 dir = normalize(n);
    vec3 color = texture2D(room, dir.xy*.5+.5).rgb;
    float line = smoothstep(.875,.96,abs(side));
    float piping = 1. / (1. + pow(abs(abs(side)-.886)*170., 2.));
    vec3 silver = vec3(dot(color,vec3(.24,.37,.39)))*vec3(.94,1.,1.15)+vec3(.13,.14,.17);
    color=mix(color,silver,line*.94)+vec3(.41,.49,.68)*piping;
    float groove = pow(.5+.5*cos(side*107.), 7.)*(1.-line);
    color *= 1.-groove*.5;
    color += vec3(.32,.45,.58)*pow(.5+.5*cos(abs(side)*107.+1.38), 6.)*(1.-line);
    // An oblique band of light moves with the surface. Preserve specular
    // highlights instead of tinting the whites of the studio lights.
    vec3 jade=vec3(color.r*.98, color.b*.99, color.g*.36+color.b*.64);
    vec3 rose=vec3(color.b*1.06, color.g*.60+color.b*.39, color.r*.27+color.b*.66);
    float phase=finish-wave*.56;
    vec3 metal=mix(color,jade,smoothstep(0.,.44,phase));
    metal=mix(metal,rose,smoothstep(1.,1.44,phase));
    metal=mix(metal,color,smoothstep(2.,2.44,phase));
    float streak=(1.-smoothstep(0.,.16,abs(fract(phase)-.22)))*step(0.,phase)*step(phase,2.99);
    gl_FragColor=vec4((metal+vec3(.17,.16,.12)*streak*streak)*light,1.);
  }`;

// The GPU draws the entire sculpture with one indexed call per changed pose.
export function ribbonRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
  });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  function shader(type: number, source: string) {
    const sh = gl!.createShader(type);
    if (!sh) return;
    gl!.shaderSource(sh, source);
    gl!.compileShader(sh);
    gl!.attachShader(program!, sh);
    gl!.deleteShader(sh);
  }
  shader(gl.VERTEX_SHADER, vertex);
  shader(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const { buffer, indices } = createRibbon();
  const vb = gl.createBuffer(),
    ib = gl.createBuffer(),
    map = gl.createTexture();
  gl.bindBuffer(gl.ARRAY_BUFFER, vb);
  gl.bufferData(gl.ARRAY_BUFFER, buffer, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.bindTexture(gl.TEXTURE_2D, map);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, lights, lights, 0, gl.RGBA, gl.UNSIGNED_BYTE, studio());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  for (const param of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, param, gl.CLAMP_TO_EDGE);
  for (const [name, length, offset] of [
    ["pos", 3, 0],
    ["normal", 3, 3],
    ["ao", 1, 6],
    ["edge", 1, 7],
  ] as const) {
    const index = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, length, gl.FLOAT, false, stride * 4, offset * 4);
  }
  gl.enable(gl.DEPTH_TEST);
  const matrix = gl.getUniformLocation(program, "model");
  const finish = gl.getUniformLocation(program, "finish");
  return {
    draw(view: Vec, travel = 0) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix3fv(matrix, false, rotate(view));
      gl.uniform1f(finish, travel);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.deleteBuffer(vb);
      gl.deleteBuffer(ib);
      gl.deleteTexture(map);
      gl.deleteProgram(program);
    },
  };
}

// Rasterize the same mesh without requiring WebGL, including on the build host.
export function paintRibbon(size: number, view: Vec = initialView) {
  const { buffer: m, indices } = createRibbon(),
    lightMap = studio(),
    r = rotate(view);
  const data = new Uint8ClampedArray(size * size * 4),
    depth = new Float32Array(size * size).fill(-6);
  for (let k = 0; k < m.length; k += stride) {
    for (const p of [k, k + 3]) {
      const [x, y, z] = [m[p], m[p + 1], m[p + 2]];
      for (let i = 0; i < 3; i++) m[p + i] = r[i] * x + r[i + 3] * y + r[i + 6] * z;
    }
    m[k] = size * (0.5 + 0.1245 * m[k]);
    m[k + 1] = size * (0.5 - 0.1245 * (m[k + 1] + 0.13));
  }
  for (let f = 0; f < indices.length; f += 3) {
    const a = indices[f] * stride,
      b = indices[f + 1] * stride,
      c = indices[f + 2] * stride;
    const x = m[a],
      y = m[a + 1],
      p = m[b] - x,
      q = m[b + 1] - y,
      w = m[c] - x,
      h = m[c + 1] - y;
    const den = p * h - w * q;
    if (den >= 0) continue;
    const ymin = max(0, Math.ceil(y + min(0, q, h))),
      ymax = min(size - 1, y + max(0, q, h));
    const xmin = max(0, Math.ceil(x + min(0, p, w))),
      xmax = min(size - 1, x + max(0, p, w));
    for (let j = ymin; j <= ymax; j++)
      for (let i = xmin; i <= xmax; i++) {
        const B = ((i - x) * h - (j - y) * w) / den,
          C = ((j - y) * p - (i - x) * q) / den,
          A = 1 - B - C;
        if (min(A, B, C) < -1e-5) continue;
        const z = A * m[a + 2] + B * m[b + 2] + C * m[c + 2],
          index = j * size + i;
        if (z < depth[index]) continue;
        depth[index] = z;
        const nx = A * m[a + 3] + B * m[b + 3] + C * m[c + 3],
          ny = A * m[a + 4] + B * m[b + 4] + C * m[c + 4],
          nz = A * m[a + 5] + B * m[b + 5] + C * m[c + 5];
        const weight = 0.5 / sqrt(nx * nx + ny * ny + nz * nz);
        const pixel =
          (Math.round((ny * weight + 0.5) * (lights - 1)) * lights +
            Math.round((nx * weight + 0.5) * (lights - 1))) *
          4;
        const side = abs(A * m[a + 7] + B * m[b + 7] + C * m[c + 7]);
        const luminance = (A * m[a + 6] + B * m[b + 6] + C * m[c + 6]) * (0.978 + 0.045 * z);
        const u = min(1, max(0, (side - 0.875) / 0.085)),
          line = u * u * (3 - 2 * u) * 0.94;
        const silver = lightMap[pixel] * 0.24 + lightMap[pixel + 1] * 0.37 + lightMap[pixel + 2] * 0.39;
        const piping = band(side - 0.886, 170);
        const etch = 1 - pow(0.5 + 0.5 * cos(side * 107), 7) * (1 - line) * 0.5;
        const reflection = pow(0.5 + 0.5 * cos(side * 107 + 1.38), 6) * (1 - line);
        data[index * 4] =
          luminance * (lightMap[pixel] * (1 - line) + (silver * 0.94 + 33) * line + 105 * piping) * etch +
          luminance * 82 * reflection;
        data[index * 4 + 1] =
          luminance * (lightMap[pixel + 1] * (1 - line) + (silver + 36) * line + 125 * piping) * etch +
          luminance * 115 * reflection;
        data[index * 4 + 2] =
          luminance *
            (lightMap[pixel + 2] * (1 - line) + (silver * 1.15 + 43) * line + 174 * piping) *
            etch +
          luminance * 148 * reflection;
        data[index * 4 + 3] = 255;
      }
  }
  return data;
}
