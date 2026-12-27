import gsap from "gsap";
import { clamp, mix } from "@/lib/math";
import { createSpring } from "@/lib/spring";
import {
  createProgram,
  createTexture,
  fullScreenTriangle,
  loadBitmap,
  pixelRatio,
  releaseContext,
  uploadImage,
} from "./gl";

const FRAGMENT = `uniform sampler2D uP,uA,uB;uniform vec2 uR,uC,uW;uniform vec4 uQ,uN,uM;uniform float uD,uL,uT;out vec4 o;
float ink(sampler2D s,vec4 r,vec2 p){vec2 c=(p-r.xy)/r.zw;if(c.x<0.||c.y<0.||c.x>1.||c.y>1.)return 0.;return textureLod(s,c,0.).a;}
vec4 see(vec2 p,float k){
float a=max(ink(uA,uN,p),ink(uB,uM,p));
vec3 lt=mix(vec3(.957,.961,.953),vec3(.89,.902,.89),smoothstep(.0,.78,length((p/uR-vec2(.5,.38))/vec2(.7,.75))));lt=mix(lt,vec3(.925,.937,.925),smoothstep(.72,1.,p.y/uR.y)*.6);
vec3 gr=mix(vec3(.13,.48,.34),vec3(.075,.33,.23),smoothstep(0.,.8,length((p/uR-vec2(.5,.4))/vec2(.7,.8))));
vec3 b=mix(mix(lt,vec3(.067,.086,.075),a),mix(gr,vec3(.953,.945,.902),a),k);
vec2 c=(p-uQ.xy)/uQ.zw;if(c.x>0.&&c.y>0.&&c.x<1.&&c.y<1.){vec4 f=textureLod(uP,c,0.);vec3 n=f.a>0.?f.rgb/f.a:vec3(0.);float g=pow(clamp((dot(n,vec3(.299,.587,.114))-.02)*1.22,0.,1.),.86);n=mix(vec3(g),n,k);b=mix(b,n,f.a);}
return vec4(b,1.);}
void main(){vec2 x=vec2(gl_FragCoord.x,uR.y*uD-gl_FragCoord.y)/uD;vec2 v=x-uC;
float sp=length(uW);if(sp>.001){vec2 d=uW/sp;float al=dot(v,d);float s=min(sp,.32);v+=d*al*(1./(1.+s)-1.);vec2 q=vec2(-d.y,d.x);v+=q*dot(v,q)*s*.6;}
float th=atan(v.y,v.x),r=uL*(1.+.018*sin(th*3.+uT*1.7)+.014*sin(th*2.-uT*1.3));float l=length(v);
if(uL<1.||l>r*1.35){o=see(x,0.);return;}
float t=l/r;vec2 n=v/max(l,.001);float q=.75/uD;vec3 a=vec3(0.),c=vec3(0.);
if(l>r-q){float e=1.-smoothstep(1.,1.35,max(t,1.));a=see(x-n*r*.13*e*e,0.).rgb;float s=exp(-max(t-1.,0.)*9.);a*=1.-.16*s*s;}
if(l<r+q){float z0=min(t,1.),k=pow(z0,4.);for(int i=0;i<3;i++)c[i]=see(uC+(x-uC)*(mix(.8,1.,z0*z0)+k*(.34+float(i)*.022)),1.)[i];
float rim=smoothstep(.86,1.,z0);c+=vec3(.42,.58,.5)*pow(rim,4.)*.42*(.5+.5*dot(n,normalize(vec2(-.6,-.8))));c*=1.-.16*smoothstep(.7,.97,z0)*(1.-rim);}
o=vec4(mix(c,a,smoothstep(r-q,r+q,l)),1.);}`;

const NARROW = 760;
const TOUCH_HOLD = 2.2;

type Box = { x: number; y: number; w: number; h: number };
type Word = { x: number; y: number; w: number; h: number; size: number };

export type HeroLensParts = {
  hero: HTMLElement;
  canvas: HTMLCanvasElement;
  photo: HTMLImageElement;
  names: HTMLElement[];
  colour: string;
  still?: boolean;
};

export function createHeroLens({
  hero,
  canvas,
  photo,
  names,
  colour,
  still = false,
}: HeroLensParts) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) return null;

  const { program, uniforms: u } = createProgram(
    gl,
    "in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",
    FRAGMENT,
  );
  fullScreenTriangle(gl);
  gl.useProgram(program);
  gl.uniform1i(u.uP, 0);
  gl.uniform1i(u.uA, 1);
  gl.uniform1i(u.uB, 2);
  const textures = [createTexture(gl), createTexture(gl), createTexture(gl)];

  const listeners = new AbortController();
  const lens = { x: 0, y: 0, vx: 0, vy: 0, px: 0, py: 0, time: 0, parallax: 0 };
  const radius = createSpring(60, 11);
  const intro = { value: 0 };
  const pointer = { x: -1e4, y: -1e4, overUi: false, moved: false };
  let size = { w: 0, h: 0, ratio: 1 };
  let frame: Box = { x: 0, y: 0, w: 0, h: 0 };
  let words: Word[] = [];
  let touchUntil = 0;
  let ready = false;
  let disposed = false;
  let cap = 2;
  let since = 0;
  let sampled = 0;
  let slow = 0;
  const hover = window.matchMedia("(hover: hover)");

  const measure = () => {
    const box = hero.getBoundingClientRect();
    size = { w: hero.clientWidth, h: hero.clientHeight, ratio: Math.min(pixelRatio(), cap) };
    canvas.width = Math.round(size.w * size.ratio);
    canvas.height = Math.round(size.h * size.ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const p = photo.getBoundingClientRect();
    frame = { x: p.left - box.left, y: p.top - box.top, w: p.width, h: p.height };
    words = names.map((name) => {
      const r = name.getBoundingClientRect();
      const fontSize = parseFloat(getComputedStyle(name).fontSize);
      return {
        x: r.left - box.left + r.width / 2,
        y: r.top - box.top + r.height / 2,
        w: 0,
        h: 0,
        size: fontSize,
      };
    });
  };

  const typeset = () => {
    const ratio = size.ratio;
    const style = getComputedStyle(names[0]);
    names.forEach((name, i) => {
      const word = words[i];
      const px = word.size * ratio;
      const paper = document.createElement("canvas");
      const pen = paper.getContext("2d");
      if (!pen) return;
      const setFont = () => {
        pen.font = `500 ${px}px ${style.fontFamily}`;
        if ("letterSpacing" in pen) pen.letterSpacing = `${-0.055 * px}px`;
      };
      setFont();
      const text = name.textContent ?? "";
      paper.width = Math.ceil(pen.measureText(text).width + px * 0.3);
      paper.height = Math.ceil(px * 1.5);
      setFont();
      pen.textBaseline = "middle";
      pen.fillStyle = "#fff";
      pen.fillText(text, px * 0.13, paper.height / 2);
      word.w = paper.width / ratio;
      word.h = paper.height / ratio;
      gl.activeTexture(gl.TEXTURE1 + i);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      uploadImage(gl, textures[i + 1], paper, false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    });
  };

  const draw = (dt: number) => {
    if (!ready) return;
    const { w, h, ratio } = size;
    const narrow = w <= NARROW;
    const scrolled = clamp(window.scrollY / h, 0, 1);
    const drift = still ? 0 : scrolled;
    const now = performance.now() / 1000;
    lens.time += dt;

    const manual = pointer.x > 0 && pointer.y < h - window.scrollY && !pointer.overUi;
    const auto = !hover.matches || !pointer.moved;
    let targetX: number;
    let targetY: number;
    let targetRadius = Math.min(w, h) * (narrow ? 0.25 : 0.185);

    if (manual) {
      targetX = pointer.x;
      targetY = pointer.y + window.scrollY;
    } else if (auto && now > touchUntil && still) {
      targetX = w * 0.5;
      targetY = narrow ? h * 0.4 : h * 0.48;
    } else if (auto && now > touchUntil) {
      const a = lens.time * 0.42;
      targetX = w * (0.5 + Math.sin(a) * 0.31);
      targetY = (narrow ? h * 0.4 : h * 0.48) + Math.sin(a * 2.1) * h * 0.13;
    } else {
      targetX = lens.x;
      targetY = lens.y;
      if (now > touchUntil) targetRadius = 0;
    }
    if (auto && now < touchUntil) {
      targetX = lens.px;
      targetY = lens.py;
      targetRadius *= 1.15;
    }
    if (intro.value < 0.75 || scrolled > 0.55) targetRadius = 0;

    const steps = Math.max(1, Math.ceil(dt / 0.008));
    const step = dt / steps;
    const stiffness = auto && !manual ? 26 : 120;
    const damping = auto && !manual ? 9 : 17;
    for (let i = 0; i < steps; i++) {
      lens.vx += ((targetX - lens.x) * stiffness - lens.vx * damping) * step;
      lens.vy += ((targetY - lens.y) * stiffness - lens.vy * damping) * step;
      lens.x += lens.vx * step;
      lens.y += lens.vy * step;
    }
    if (radius.value < 4 && targetRadius > 0) {
      lens.x = targetX;
      lens.y = targetY;
      lens.vx = lens.vy = 0;
    }
    radius.step(targetRadius, dt);
    radius.value = Math.max(0, radius.value);

    const lean = pointer.x > 0 && !narrow && !still ? clamp((pointer.x / w - 0.5) * 2, -1, 1) : 0;
    lens.parallax = mix(lens.parallax, lean, 1 - Math.exp(-dt * 4));
    const apart = drift * drift * 1.1 + drift * 0.25;

    gl.uniform2f(u.uR, w, h);
    gl.uniform1f(u.uD, ratio);
    gl.uniform2f(u.uC, lens.x, lens.y);
    gl.uniform1f(u.uL, radius.value);
    gl.uniform2f(u.uW, lens.vx / 5200, lens.vy / 5200);
    gl.uniform1f(u.uT, still ? 0 : now % 1000);
    gl.uniform4f(
      u.uQ,
      frame.x - lens.parallax * 9,
      frame.y + drift * h * 0.16 + (1 - intro.value) * h * 0.05,
      frame.w,
      frame.h + 2,
    );
    [u.uN, u.uM].forEach((location, i) => {
      const word = words[i];
      const side = i ? 1 : -1;
      const x =
        mix(w / 2, word.x, narrow ? 1 : intro.value) + side * apart * w * 0.32 + lens.parallax * 5;
      const y = word.y + drift * h * 0.1 + (narrow ? (1 - intro.value) * word.size * 1.4 : 0);
      gl.uniform4f(location, x - word.w / 2, y - word.h / 2, word.w, word.h);
    });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    if (!ready) return;
    measure();
    typeset();
    draw(0);
  };

  const watch = (delta: number) => {
    since += delta;
    if (since < 2000 || size.ratio <= 1) return;
    sampled += delta;
    if (delta > 25) slow += delta;
    if (sampled < 2000) return;
    if (slow / sampled > 0.6) {
      cap = Math.max(1, size.ratio - 0.5);
      resize();
    }
    sampled = slow = 0;
  };

  const tick = (_time: number, delta: number) => {
    if (window.scrollY >= size.h || document.hidden) {
      sampled = slow = 0;
      return;
    }
    draw(clamp(delta / 1000, 0.001, 0.05));
    watch(delta);
  };

  const options = { signal: listeners.signal, passive: true };
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      pointer.moved = true;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.overUi = event.target instanceof Element && !!event.target.closest("a,button,p");
    },
    options,
  );
  document.addEventListener(
    "pointerleave",
    () => {
      pointer.x = pointer.y = -1e4;
    },
    options,
  );
  hero.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType === "mouse") return;
      const box = hero.getBoundingClientRect();
      lens.px = event.clientX - box.left;
      lens.py = event.clientY - box.top;
      touchUntil = performance.now() / 1000 + TOUCH_HOLD;
    },
    options,
  );
  canvas.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      ready = false;
      hero.removeAttribute("data-lens");
    },
    { signal: listeners.signal },
  );

  const observer = new ResizeObserver(resize);
  const family = getComputedStyle(names[0]).fontFamily;
  const fonts = Promise.race([
    document.fonts.load(`500 100px ${family}`, "Oleksandr").catch(() => []),
    new Promise((resolve) => setTimeout(resolve, 1800)),
  ]);

  const start = Promise.all([loadBitmap(colour, { premultiplyAlpha: "premultiply" }), fonts]).then(
    ([bitmap]) => {
      if (disposed) return;
      gl.activeTexture(gl.TEXTURE0);
      uploadImage(gl, textures[0], bitmap);
      measure();
      typeset();
      lens.x = size.w / 2;
      lens.y = size.h / 2;
      ready = true;
      draw(0);
      hero.setAttribute("data-lens", "");
      if (still) intro.value = 1;
      else gsap.to(intro, { value: 1, duration: 1.5, ease: "expo.out" });
      gsap.ticker.add(tick);
      observer.observe(hero);
    },
  );

  return {
    ready: start,
    destroy() {
      disposed = true;
      listeners.abort();
      observer.disconnect();
      gsap.ticker.remove(tick);
      gsap.killTweensOf(intro);
      hero.removeAttribute("data-lens");
      releaseContext(gl);
    },
  };
}
