import { clamp, viewport } from "@/lib/math";
import { createSpring } from "@/lib/spring";
import {
  createProgram,
  createTexture,
  fullScreenTriangle,
  pixelRatio,
  imageAccept,
  uploadImage,
} from "@/webgl/gl";

const FRAGMENT = `uniform sampler2D uA,uB;uniform vec2 uS,uC;uniform float uX,uD,uZ;out vec4 o;
void main(){vec2 p=gl_FragCoord.xy-uS*.5;p.y=-p.y;
vec2 h=uC*.5*vec2(mix(.72,1.,uZ),uZ),q=abs(p)-h;float k=uC.x*.03*min(1.,uZ*2.);q+=k;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-k;float m=1.-smoothstep(-.8,.8,d);
vec2 c=p/uC/mix(1.12,1.,uZ)+.5;float v=c.y+uX*uD;vec3 t;if(uD>0.)t=v>1.?texture(uB,vec2(c.x,v-1.)).rgb:texture(uA,vec2(c.x,v)).rgb;else t=v<0.?texture(uB,vec2(c.x,v+1.)).rgb:texture(uA,vec2(c.x,v)).rgb;
o=vec4(t*m,m);}`;

const SLIDE = 0.5;
const inOut = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

export function trackPreview() {
  if (!window.matchMedia("(hover: hover)").matches) return () => {};
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!gl) return () => {};
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    left: "0",
    top: "0",
    zIndex: "25",
    pointerEvents: "none",
    visibility: "hidden",
    willChange: "transform",
  });
  document.body.append(canvas);

  const { program, uniforms: u } = createProgram(
    gl,
    "in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",
    FRAGMENT,
  );
  gl.useProgram(program);
  fullScreenTriangle(gl);
  gl.uniform1i(u.uA, 0);
  gl.uniform1i(u.uB, 1);

  let textures = [createTexture(gl), createTexture(gl)];
  const thumbs = new Map<string, Promise<ImageBitmap | null>>();
  const sx = createSpring(120, 17);
  const sy = createSpring(120, 17);
  const sz = createSpring(120, 19);
  const listeners = new AbortController();
  let on = 0;
  let row: HTMLElement | null = null;
  let shown = "";
  let next: string | null = null;
  let slide = 1;
  let direction = 1;
  let goal = { x: 0, y: 0 };
  let pointer = { x: 0, y: 0 };
  let frame = 0;
  let previous = 0;

  const thumb = (source: string) => {
    if (!thumbs.has(source)) {
      thumbs.set(
        source,
        fetch(source, { headers: { Accept: imageAccept } })
          .then((response) => response.blob())
          .then((blob) =>
            createImageBitmap(blob, { resizeWidth: 960, resizeHeight: 540, resizeQuality: "high" }),
          )
          .catch(() => null),
      );
    }
    return thumbs.get(source)!;
  };

  const bind = (unit: number, image?: ImageBitmap) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, textures[unit]);
    if (image) uploadImage(gl, textures[unit], image, false);
  };

  const size = () => {
    const width = clamp(viewport().width * 0.25, 220, 420);
    return [width, width * 0.5625] as const;
  };

  const turn = (target: HTMLElement) => {
    const source = target.dataset.preview ?? "";
    const from = row;
    row = target;
    if (source === shown && slide >= 1 && !next) return;
    next = source;
    const way =
      from?.isConnected &&
      from.parentNode === target.parentNode &&
      from.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_PRECEDING
        ? -1
        : 1;
    thumb(source).then((image) => {
      if (!image || next !== source) return;
      next = null;
      if (!shown || sz.value < 0.05) {
        bind(0, image);
        slide = 1;
      } else {
        if (slide < 1) {
          textures = [textures[1], textures[0]];
          bind(0);
        }
        bind(1, image);
        slide = 0;
        direction = way;
      }
      shown = source;
      wake();
    });
    for (const sibling of [target.previousElementSibling, target.nextElementSibling]) {
      if (sibling instanceof HTMLElement && sibling.dataset.preview) thumb(sibling.dataset.preview);
    }
  };

  const tick = (now: number) => {
    const dt = clamp((now - previous) / 1000, 0.001, 0.04);
    previous = now;
    if (document.documentElement.hasAttribute("data-moving")) on = 0;
    if (on) {
      const under = document
        .elementFromPoint(pointer.x, pointer.y)
        ?.closest<HTMLElement>("[data-preview]");
      if (!under) on = 0;
      else if (under !== row) turn(under);
    }
    sx.step(goal.x, dt);
    sy.step(goal.y, dt);
    sz.step(on, dt);
    if (!on && sz.value < 0.012) {
      canvas.style.visibility = "hidden";
      sz.value = sz.velocity = 0;
      shown = "";
      row = null;
      frame = 0;
      return;
    }
    if (slide < 1) {
      slide = Math.min(1, slide + dt / SLIDE);
      if (slide === 1) {
        textures = [textures[1], textures[0]];
        bind(0);
        bind(1);
      }
    }
    const ratio = pixelRatio();
    const [w, h] = size();
    const boxW = Math.round(w) + 4;
    const boxH = Math.round(h) + 4;
    if (canvas.width !== Math.round(boxW * ratio)) {
      canvas.width = Math.round(boxW * ratio);
      canvas.height = Math.round(boxH * ratio);
      canvas.style.width = `${boxW}px`;
      canvas.style.height = `${boxH}px`;
    }
    canvas.style.visibility = "visible";
    canvas.style.transform = `translate(${sx.value - boxW / 2}px, ${sy.value - boxH / 2}px)`;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.uS, canvas.width, canvas.height);
    gl.uniform2f(u.uC, w * ratio, h * ratio);
    gl.uniform1f(u.uX, slide < 1 ? inOut(slide) : 0);
    gl.uniform1f(u.uD, direction);
    gl.uniform1f(u.uZ, clamp(sz.value, 0, 1));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = requestAnimationFrame(tick);
  };

  function wake() {
    if (frame) return;
    sx.value = goal.x;
    sy.value = goal.y;
    sx.velocity = sy.velocity = 0;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }

  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      pointer = { x: event.clientX, y: event.clientY };
      const target = event.target.closest<HTMLElement>("[data-preview]");
      if (!target || document.documentElement.hasAttribute("data-moving")) {
        on = 0;
        return;
      }
      const [w, h] = size();
      const { width, height } = viewport();
      const side = pointer.x + w + 60 > width ? -1 : 1;
      goal = {
        x: pointer.x + side * (w / 2 + 40),
        y: clamp(pointer.y, h / 2 + 20, height - h / 2 - 20),
      };
      on = 1;
      if (target !== row || !frame) turn(target);
    },
    { signal: listeners.signal },
  );
  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      on = 0;
    },
    { signal: listeners.signal },
  );

  return () => {
    listeners.abort();
    cancelAnimationFrame(frame);
    canvas.remove();
  };
}
