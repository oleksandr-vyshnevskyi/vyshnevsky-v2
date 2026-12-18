export type Uniforms = Record<string, WebGLUniformLocation | null>;

const SOFTWARE = /swiftshader|llvmpipe|softpipe|software|basic render/i;
let support: boolean | undefined;

export function supportsWebGL2() {
  if (support !== undefined) return support;
  try {
    if (localStorage.getItem("ov-webgl") === "force") return (support = true);
  } catch {}
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return (support = false);
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return (support = !SOFTWARE.test(renderer));
  } catch {
    return (support = false);
  }
}

export function createProgram(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram();
  const header = "#version 300 es\nprecision highp float;\n";
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Shader could not be created");
    gl.shaderSource(shader, header + source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? "Shader did not compile");
    }
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);

  const uniforms: Uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i);
    if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
  }
  return { program, uniforms };
}

export function createTexture(gl: WebGL2RenderingContext) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([20, 48, 40, 255]),
  );
  return texture;
}

export function uploadImage(
  gl: WebGL2RenderingContext,
  texture: WebGLTexture,
  source: TexImageSource,
  mipmaps = true,
) {
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  if (!mipmaps) return;
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
}

export const imageAccept = "image/avif,image/webp,image/*;q=0.8";

export async function loadBitmap(url: string, options?: ImageBitmapOptions) {
  const response = await fetch(url, { headers: { Accept: imageAccept } });
  if (!response.ok) throw new Error(`Could not load ${url}`);
  return createImageBitmap(await response.blob(), options);
}

export function fullScreenTriangle(gl: WebGL2RenderingContext) {
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
}

export function releaseContext(gl: WebGL2RenderingContext) {
  const canvas = gl.canvas;
  window.setTimeout(() => {
    if (canvas instanceof HTMLCanvasElement && canvas.isConnected) return;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }, 0);
}

export const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);
