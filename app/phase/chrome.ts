// Parametric, audio-driven counterpart to the software renderer in metal.ts.
// Each vertex is a pair of angles on a torus. Recompute the surface normals
// after displacement so that reflected light travels with each fold.
const vertex = `#version 300 es
precision highp float;
uniform float clockPhase, amplitude, profileIndex;
uniform vec2 look;
out vec3 normal;
out float depth, ambient;

vec3 shape(float u, float v) {
  float t = clockPhase;
  float bend = 0.035 * sin(3. * u + .3 + t) + .025 * cos(4. * u - t * .8);
  float radius = .41 + .02 * cos(3. * u - 1.9)
    + (.047 + amplitude * .019) * sin(9. * u - 4. * v + .45 * sin(2. * v - 2. * u) + t)
    + .011 * cos(18. * u - 8. * v + .7 * sin(2. * u + v) + t * 2.)
    + .011 * sin(6. * v + 5. * u + 1. + t) + amplitude * .031 * sin(5. * u + t);
  // Crossfade the centreline and tube profiles together. Each surface is
  // periodic in both angles, including the interpolations between voices.
  float petal = max(0., profileIndex - 1.);
  float fold = max(0., 1. - abs(profileIndex - 1.));
  float a = 5. * u + .24 * sin(t);
  float b = 3. * u - .41 + .23 * sin(.7 * t);
  bend = mix(bend, .148 * cos(a), petal);
  bend = mix(bend, .112 * cos(b), fold);
  radius = mix(radius, .347 + .065 * cos(a) + .053 * sin(3. * v - a + .7 * t)
    + .009 * sin(7. * v + a) + .035 * amplitude, petal);
  radius = mix(radius, .361 + .075 * cos(2. * v - b + t) + .017 * cos(9. * v - 3. * u)
    + .038 * amplitude, fold);
  float r = 1. + bend + radius * cos(v);
  vec3 p = vec3(cos(u) * r, sin(u) * r, radius * sin(v) +
     (.062 + amplitude * .04) * sin(4. * u + 1.2 - t) + .018 * sin(7. * u + t) );
  p.z += .165 * petal * sin(a) + .414 * fold * sin(b);
  float tilt = .92 - .50 * petal - .34 * fold + .18 * look.y + .057 * sin(.6 * t);
  float angle = -.69 + .48 * petal + 1.24 * fold + .23 * look.x + .067 * sin(.92 * t);
  p.yz = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt)) * p.yz;
  p.xy = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * p.xy;
  return p;
}

void main() {
  float u = 6.2831853 * float(gl_VertexID / 96) / 192.;
  float v = 6.2831853 * float(gl_VertexID % 96) / 96.;
  vec3 p = shape(u, v);
  normal = normalize(cross(shape(u + .008, v) - shape(u - .008, v),
                          shape(u, v + .012) - shape(u, v - .012)));
  depth = p.z;
  ambient = .8 + .2 * cos(v) + .07 * sin(v);
  // Keep a safety margin for displaced crests at the most oblique view.
  float scale = .609 - .021 * profileIndex;
  gl_Position = vec4(p.x * scale, -p.y * scale, -p.z * .45, 1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 normal;
in float depth, ambient;
out vec4 color;
uniform float amplitude, profileIndex;
float line(float x, float spread) { return 1. / (1. + x * x * spread * spread); }
void main() {
  vec3 n = normalize(normal);
  vec3 r = reflect(vec3(0., 0., -1.), n);
  float stripe = r.y + .22 * r.x - .19 * r.z + .12 * depth;
  float strip = stripe + .41;
  float halo = line(strip, 5.1);
  float pearl = line(stripe - .33, 10.) + line(stripe - .27, 74.);
  float glow = line(r.z + .84, 11.) * (1.1 - .6 * n.x);
  float blue = line(stripe - .72, 5.5);
  float violet = line(r.x - .64, 4.5);
  float specular = line(r.x - .47 + .22 * r.y, 70.) * 1.5 + line(r.x + .8 - .27 * r.y, 43.);
  float light = (ambient * .85 + .19) * (.95 + .12 * depth);
  float white = 139. * line(strip - .12, 58.) + pearl * 130.
      + specular * 190. + line(n.z - .06, 36.) * 189.;
  float shade = 3. + white + 141. * halo + 15. * blue;
  vec3 iridescence = vec3(violet * 111. + 37. * glow, halo * 28. + glow * 130. + 31. * blue + violet * 34.,
     6. + halo * 110. + glow * 240. + 276. * blue + violet * 182.);
  vec3 alloy = light * (shade + iridescence * (1. + .2 * amplitude)) / 255.;
  vec3 aqua = mix(alloy.gbr, alloy.gbb, .58);
  vec3 copper = mix(alloy.brg, alloy.bgr, .36);
  color = vec4(mix(mix(alloy, aqua, min(profileIndex, 1.)), copper, max(profileIndex - 1., 0.)), 1.);
}`;

export function initChrome(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [kind, body] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(kind);
    if (!shader) return;
    gl.shaderSource(shader, body);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const triangles = new Uint16Array(192 * 96 * 6);
  let off = 0;
  for (let i = 0; i < 192; i++) {
    for (let j = 0; j < 96; j++) {
      const a = i * 96 + j,
        b = ((i + 1) % 192) * 96 + j,
        c = b - j + ((j + 1) % 96),
        d = a - j + ((j + 1) % 96);
      triangles[off++] = a;
      triangles[off++] = b;
      triangles[off++] = c;
      triangles[off++] = a;
      triangles[off++] = c;
      triangles[off++] = d;
    }
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, triangles, gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.frontFace(gl.CW);
  const [clock, amp, preset, look] = ["clockPhase", "amplitude", "profileIndex", "look"].map((s) =>
    gl.getUniformLocation(program, s),
  );
  return {
    paint(size: number, time: number, level: number, variant: number, x: number, y: number) {
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = canvas.height = size;
        gl.viewport(0, 0, size, size);
      }
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(clock, time);
      gl.uniform1f(amp, level);
      gl.uniform1f(preset, variant);
      gl.uniform2f(look, x, y);
      gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
