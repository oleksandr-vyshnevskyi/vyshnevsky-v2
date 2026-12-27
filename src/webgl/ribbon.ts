import gsap from "gsap";
import { clamp, mix } from "@/lib/math";
import { scrollToY } from "@/lib/scroll";
import { createSpring } from "@/lib/spring";
import {
  createProgram,
  createTexture,
  loadBitmap,
  pixelRatio,
  releaseContext,
  uploadImage,
} from "./gl";

const VERTEX = `in vec2 a;uniform vec2 uS,uR;uniform float uO,uV,uC,uY,uK;out vec2 t;out float k;
void main(){vec3 q=vec3(uO+a.x*uS.x,a.y*uS.y,0.);float n=q.x/(uR.x*.5);float s=sign(uV)*pow(abs(uV),.9)*uK;
q.y*=1.+n*(.07*uK+s*.07);q.x+=cos(a.y*3.1416)*s*uS.x*.04;
q.y+=sin(n*3.1+.55)*uS.y*(.09*min(1.,.6*uR.x/uS.x)*uK+abs(s)*.03)*-1.+sin(n*2.1)*s*uS.y*.07;
q.z=-n*n*uR.x*.12*uK+cos(n*2.6)*uR.x*(.015*uK+abs(s)*.03)-uC*uR.y*.45;
float D=uR.y*1.5;t=vec2(a.x+.5,.5-a.y);k=n;gl_Position=vec4(q.x*2./uR.x*D,(q.y+uY)*2./uR.y*D,0.,D-q.z);}`;

const FRAGMENT = `in vec2 t;in float k;uniform sampler2D uA,uB;uniform vec2 uS;uniform float uM,uV,uL,uD;out vec4 o;
vec3 pic(vec2 c){return mix(texture(uA,c).rgb,texture(uB,c).rgb,uM);}
void main(){float r=uS.x/uS.y,f=16./9.;vec2 c=t-.5;if(r<f){c.x*=r/f;c.x-=(1.-r/f)*.24;}else c.y*=f/r;c=c*(1.-.03*uL)+.5;
float e=uV*.005*(.35+abs(t.x-.5)*2.);vec3 m=vec3(pic(c+vec2(e,0.)).r,pic(c).g,pic(c-vec2(e,0.)).b);
m*=mix(.4,1.,uL)*(1.-.22*clamp(abs(k)-.5,0.,1.));
vec2 q=abs(t-.5)*uS-uS*.5+14.;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-14.;float w=fwidth(d);float al=1.-smoothstep(-w,w,d);
o=vec4(m,1.)*al*uD;}`;

const COLUMNS = 40;
const ROWS = 14;
const NARROW = 760;
const DRAG_START = 6;

export type RibbonItem = { image: string; video?: string };

type Card = {
  item: RibbonItem;
  still: WebGLTexture;
  motion: WebGLTexture | null;
  video: HTMLVideoElement | null;
  shown: number;
  lit: number;
  fade: number;
  ready: boolean;
  asked: boolean;
  wanted: boolean;
  fresh: boolean;
};

export type RibbonParts = {
  section: HTMLElement;
  pin: HTMLElement;
  canvas: HTMLCanvasElement;
  items: RibbonItem[];
  onActive: (index: number) => void;
  onOpen: (index: number) => void;
  still?: boolean;
};

function mesh() {
  const vertices: number[] = [];
  const indices: number[] = [];
  for (let y = 0; y <= ROWS; y++) {
    for (let x = 0; x <= COLUMNS; x++) vertices.push(x / COLUMNS - 0.5, y / ROWS - 0.5);
  }
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLUMNS; x++) {
      const i = y * (COLUMNS + 1) + x;
      indices.push(i, i + 1, i + COLUMNS + 1, i + 1, i + COLUMNS + 2, i + COLUMNS + 1);
    }
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

export function createRibbon({
  section,
  pin,
  canvas,
  items,
  onActive,
  onOpen,
  still = false,
}: RibbonParts) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) return null;

  const { program, uniforms: u } = createProgram(gl, VERTEX, FRAGMENT);
  const { vertices, indices } = mesh();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.useProgram(program);
  gl.uniform1i(u.uA, 0);
  gl.uniform1i(u.uB, 1);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const last = items.length - 1;
  const count = items.length;
  const wrap = (index: number) => ((index % count) + count) % count;
  const around = (distance: number) => distance - Math.round(distance / count) * count;
  const cards: Card[] = items.map((item) => ({
    item,
    still: createTexture(gl),
    motion: null,
    video: null,
    shown: 0,
    lit: 0,
    fade: 0,
    ready: false,
    asked: false,
    wanted: false,
    fresh: false,
  }));
  const bend = createSpring(80, 14);
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let card = { w: 800, h: 450, gap: 60 };
  let narrow = false;
  let current = 0;
  let previous = 0;
  let raw = 0;
  let rawPrevious = -1;
  let active = -1;
  let inView = false;
  let idle = 0;
  let aimed = false;
  let dragging = false;
  let paused = false;
  let drag: {
    x: number;
    y: number;
    moved: number;
    speed: number;
    time: number;
    last: number;
  } | null = null;

  let spare = 0;
  const span = () => section.clientHeight - spare - pin.offsetHeight;
  const top = () => section.getBoundingClientRect().top + window.scrollY;
  const yOf = (index: number) => top() + span() * (0.04 + (0.92 * index) / last);
  const goTo = (index: number, duration = 1.2) =>
    scrollToY(yOf(clamp(index, 0, last)), { duration });

  const load = (target: Card) => {
    if (target.asked) return;
    target.asked = true;
    loadBitmap(target.item.image)
      .then((bitmap) => {
        uploadImage(gl, target.still, bitmap);
        target.ready = true;
      })
      .catch(() => {
        target.ready = true;
      });
  };

  const film = (target: Card) => {
    if (!target.item.video || target.video) return;
    const video = document.createElement("video");
    video.muted = video.loop = video.playsInline = true;
    video.preload = "auto";
    video.src = target.item.video;
    target.video = video;
    target.motion = createTexture(gl);
    if ("requestVideoFrameCallback" in video) {
      const mark = () => {
        target.fresh = true;
        video.requestVideoFrameCallback(mark);
      };
      video.requestVideoFrameCallback(mark);
    }
  };

  const play = (index: number) => {
    cards.forEach((target, i) => {
      target.wanted = i === index;
      if (target.wanted) film(target);
      if (!target.video) return;
      if (target.wanted) target.video.play().catch(() => {});
      else target.video.pause();
    });
  };

  const setActive = (index: number) => {
    if (index === active) return;
    active = index;
    onActive(index);
    if (inView) play(index);
  };

  const measure = () => {
    narrow = window.innerWidth <= NARROW;
    spare = parseFloat(getComputedStyle(section).paddingBottom) || 0;
    const w = pin.clientWidth;
    const h = pin.clientHeight;
    const ratio = pixelRatio();
    if (narrow) {
      const width = w * 0.84 * (still ? 0.94 : 1);
      card = { w: width, h: Math.min(width * 0.8, h * 0.4), gap: width * (still ? 0.08 : 0.055) };
    } else {
      const width = Math.min(w * 0.6, (h * 0.56 * 16) / 9) * (still ? 0.9 : 1);
      card = { w: width, h: (width * 9) / 16, gap: width * (still ? 0.08 : 0.055) };
    }
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  let shownState = "";
  let settled = false;

  const draw = (dt: number) => {
    const w = pin.clientWidth;
    const h = pin.clientHeight;
    const state = `${current.toFixed(4)} ${bend.value.toFixed(4)} ${w} ${h} ${canvas.width} ${active} ${cards.filter((target) => target.ready).length}`;
    if (settled && state === shownState) return;
    shownState = state;
    let moving = false;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.uR, w, h);
    gl.uniform2f(u.uS, card.w, card.h);
    gl.uniform1f(u.uV, clamp(bend.value, -1.3, 1.3));
    gl.uniform1f(u.uC, 0);
    gl.uniform1f(u.uK, still ? 0 : narrow ? 0.35 : 1);
    gl.uniform1f(u.uY, narrow ? h * 0.14 : h * 0.085);

    cards.forEach((target, i) => {
      const offset = around(i - current) * (card.w + card.gap);
      if (Math.abs(offset) > w * 1.1 + card.w) return;
      target.shown = mix(target.shown, target.ready ? 1 : 0, 1 - Math.exp(-dt * 5));
      target.lit = mix(target.lit, i === active ? 1 : 0, 1 - Math.exp(-dt * 6));
      const video = target.video;
      const live = !!video && video.readyState >= 2 && !video.paused && video.currentTime > 0.05;
      target.fade = mix(target.fade, live ? 1 : 0, 1 - Math.exp(-dt * 4));
      if (
        live ||
        Math.abs(target.shown - (target.ready ? 1 : 0)) > 0.002 ||
        Math.abs(target.lit - (i === active ? 1 : 0)) > 0.002 ||
        Math.abs(target.fade - (live ? 1 : 0)) > 0.002
      )
        moving = true;

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, target.motion ?? target.still);
      if (live && video && (target.fresh || !("requestVideoFrameCallback" in video))) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
        target.fresh = false;
      }
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, target.still);
      gl.uniform1f(u.uO, offset);
      gl.uniform1f(u.uM, target.motion ? target.fade : 0);
      gl.uniform1f(u.uL, target.lit);
      gl.uniform1f(u.uD, mix(0.25, 1, target.shown));
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    });
    settled = !moving && !dragging;
  };

  const tick = (_time: number, delta: number) => {
    if (paused) return;
    const dt = clamp(delta / 1000, 0.001, 0.05);
    const box = section.getBoundingClientRect();
    const height = window.innerHeight;
    const was = inView;
    inView = box.top < height && box.bottom > 0;
    if (box.top < height * 2.5) cards.forEach(load);
    raw = clamp((-box.top / Math.max(1, span()) - 0.04) / 0.92, 0, 1) * last;
    if (rawPrevious < 0) rawPrevious = current = raw;
    const rawSpeed = (raw - rawPrevious) / dt;
    rawPrevious = raw;
    if (still) {
      const goal = idle > 0.12 ? Math.round(raw) : raw;
      current += (goal - current) * (1 - Math.exp(-dt * 7));
      if (Math.abs(goal - current) < 0.0005) current = goal;
    } else {
      current = raw;
    }

    if (!inView) {
      if (was) play(-1);
      current = raw;
      previous = current;
      return;
    }
    const speed = (current - previous) / dt;
    const nearest = Math.round(still ? raw : current);
    if (nearest !== active) setActive(nearest);
    else if (!was) play(active);
    bend.step(clamp(speed * 0.2, -0.9, 0.9), dt);
    draw(dt);

    const pinned = box.top < -8 && box.bottom > height + 8;
    idle = Math.abs(still ? rawSpeed : speed) < 0.02 && !dragging ? idle + dt : 0;
    if (Math.abs(speed) > 0.05) aimed = false;
    if (!still && pinned && idle > 0.07 && !aimed && Math.abs(current - nearest) > 0.01) {
      aimed = true;
      scrollToY(yOf(nearest), { duration: 0.75 });
    }
    previous = current;
  };

  canvas.addEventListener(
    "pointerdown",
    (event) => {
      if (event.button) return;
      const now = performance.now();
      drag = {
        x: event.clientX,
        y: window.scrollY,
        moved: 0,
        speed: 0,
        time: now,
        last: event.clientX,
      };
      canvas.setPointerCapture(event.pointerId);
    },
    options,
  );
  canvas.addEventListener(
    "pointermove",
    (event) => {
      if (!drag) return;
      const dx = event.clientX - drag.x;
      const now = performance.now();
      drag.moved = Math.max(drag.moved, Math.abs(dx));
      drag.speed = mix(drag.speed, (event.clientX - drag.last) / Math.max(1, now - drag.time), 0.4);
      drag.last = event.clientX;
      drag.time = now;
      if (drag.moved <= DRAG_START) return;
      dragging = true;
      aimed = false;
      canvas.setAttribute("data-dragging", "");
      const step = (span() * 0.92) / last;
      const start = top();
      const y = drag.y - (dx / (card.w + card.gap)) * step * 1.15;
      scrollToY(clamp(y, start + 1, start + span() - 1), { immediate: true });
    },
    options,
  );
  const release = (event: PointerEvent) => {
    if (!drag) return;
    const { moved, speed, time } = drag;
    const fling = performance.now() - time < 80 ? speed : 0;
    drag = null;
    dragging = false;
    canvas.removeAttribute("data-dragging");
    if (event.type === "pointerup" && moved <= DRAG_START) {
      const box = canvas.getBoundingClientRect();
      const index = wrap(
        Math.round(current + (event.clientX - box.left - box.width / 2) / (card.w + card.gap)),
      );
      if (index === active) onOpen(index);
      else goTo(index, 1.1);
      return;
    }
    aimed = true;
    goTo(Math.round(current - (fling * 260) / (card.w + card.gap)), 0.85);
  };
  canvas.addEventListener("pointerup", release, options);
  canvas.addEventListener("pointercancel", release, options);

  window.addEventListener(
    "keydown",
    (event) => {
      if (paused || !inView || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input,textarea,select")) return;
      const box = section.getBoundingClientRect();
      if (box.top > window.innerHeight * 0.4 || box.bottom < window.innerHeight * 0.6) return;
      const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!direction) return;
      event.preventDefault();
      goTo(active + direction, 0.9);
    },
    options,
  );

  canvas.addEventListener("webglcontextlost", (event) => event.preventDefault(), options);

  const observer = new ResizeObserver(measure);
  observer.observe(pin);
  observer.observe(section);
  measure();
  gsap.ticker.add(tick);

  return {
    goTo,
    pause(on: boolean) {
      paused = on;
      if (on) play(-1);
      else if (inView) play(active);
    },
    destroy() {
      listeners.abort();
      observer.disconnect();
      gsap.ticker.remove(tick);
      cards.forEach((target) => {
        if (!target.video) return;
        target.video.pause();
        target.video.removeAttribute("src");
        target.video.load();
      });
      releaseContext(gl);
    },
  };
}
