import { clamp } from "@/lib/math";
import { createSpring } from "@/lib/spring";
import { createProgram, createTexture, fullScreenTriangle, pixelRatio, uploadImage } from "./gl";

const FRAGMENT = `uniform sampler2D uT;uniform vec2 uC,uS;uniform float uN;out vec4 o;
vec3 at(vec2 q,float r,float k){return texture(uT,uC+q*(1.-k+k*r*r)*uS).rgb;}
void main(){vec2 q=gl_FragCoord.xy/uN*2.-1.;q.y=-q.y;float r=length(q),a=1.-smoothstep(1.-3./uN,1.,r);vec3 c=vec3(at(q,r,.56).r,at(q,r,.585).g,at(q,r,.61).b);float e=smoothstep(.9,1.,r);c=mix(c,vec3(.106,.416,.298),e*.55);o=vec4(c*a,a);}`;

type Lens = {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  uniforms: Record<string, WebGLUniformLocation | null>;
  texture: WebGLTexture;
  source: string;
};

let shared: Lens | null | undefined;

function lens() {
  if (shared !== undefined) return shared;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset.loupe = "";
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!gl) return (shared = null);
  const { program, uniforms } = createProgram(
    gl,
    "in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",
    FRAGMENT,
  );
  gl.useProgram(program);
  fullScreenTriangle(gl);
  return (shared = { canvas, gl, uniforms, texture: createTexture(gl), source: "" });
}

export function attachLoupe(frame: HTMLElement, pane: HTMLElement) {
  const x = createSpring(170, 22);
  const y = createSpring(170, 22);
  const size = createSpring(190, 20);
  const target = { x: 0, y: 0, on: 0 };
  const listeners = new AbortController();
  let frameId = 0;
  let previous = 0;

  const current = () => pane.querySelector<HTMLImageElement>("img:not([hidden])");

  const tick = (now: number) => {
    const glass = shared;
    if (!glass || !frame.isConnected || glass.canvas.parentNode !== frame) {
      frameId = 0;
      return;
    }
    const dt = clamp((now - previous) / 1000, 0.001, 0.04);
    previous = now;
    x.step(target.x, dt);
    y.step(target.y, dt);
    size.step(target.on, dt);
    const box = pane.getBoundingClientRect();
    const radius = Math.max(0, size.value) * clamp(box.width * 0.17, 90, 165);
    if (!target.on && size.value < 0.01) {
      glass.canvas.style.display = "none";
      size.value = size.velocity = 0;
      frameId = 0;
      return;
    }
    const pixels = Math.max(2, Math.round(radius * 2 * pixelRatio()));
    const style = glass.canvas.style;
    style.display = "block";
    style.width = style.height = `${radius * 2}px`;
    style.transform = `translate(${x.value - radius}px, ${y.value - radius}px)`;
    if (glass.canvas.width !== pixels) glass.canvas.width = glass.canvas.height = pixels;
    const { gl, uniforms: u } = glass;
    gl.viewport(0, 0, pixels, pixels);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.uC, x.value / box.width, y.value / box.height);
    gl.uniform2f(u.uS, radius / box.width, radius / box.height);
    gl.uniform1f(u.uN, pixels);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frameId = requestAnimationFrame(tick);
  };

  const look = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || pane.dataset.zoomed !== undefined) return;
    const image = current();
    const glass = lens();
    if (!glass || !image || !image.complete || !image.naturalWidth) return;
    const box = pane.getBoundingClientRect();
    target.x = event.clientX - box.left;
    target.y = event.clientY - box.top;
    target.on = 1;
    const source = image.currentSrc || image.src;
    if (glass.source !== source) {
      glass.source = source;
      uploadImage(glass.gl, glass.texture, image, false);
    }
    if (glass.canvas.parentNode !== frame) {
      frame.append(glass.canvas);
      size.value = size.velocity = 0;
    }
    if (!frameId) {
      x.value = target.x;
      y.value = target.y;
      x.velocity = y.velocity = 0;
      previous = performance.now();
      frameId = requestAnimationFrame(tick);
    }
  };

  const hide = () => {
    target.on = 0;
  };

  pane.addEventListener("pointermove", look, { signal: listeners.signal });
  pane.addEventListener("pointerleave", hide, { signal: listeners.signal });

  return {
    hide,
    destroy() {
      listeners.abort();
      cancelAnimationFrame(frameId);
      if (shared?.canvas.parentNode === frame) shared.canvas.remove();
    },
  };
}
