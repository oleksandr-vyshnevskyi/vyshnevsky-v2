import { clamp, mix, viewport } from "@/lib/math";
import { smooth } from "@/lib/ease";
import { createProgram, createTexture, fullScreenTriangle, uploadImage } from "./gl";

const FRAGMENT = `uniform sampler2D uT;uniform vec2 uR,uP;uniform float uQ,uK,uW,uG;out vec4 o;
vec2 src(vec2 v,float l,float r,float k){float f=r/max(l,1e-3);float s=l*(1.-k*pow(f,2.4));float an=uW*1.1*exp(-(l-r)/(r*.16+18.));float c=cos(an),n=sin(an);vec2 d=mat2(c,-n,n,c)*(v/max(l,1e-3));return (uP+d*s)/uR;}
vec2 fold(vec2 c){return 1.-abs(1.-mod(c,2.));}
void main(){vec2 x=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y),v=x-uP;float l=length(v),th=atan(v.y,v.x);
float r=uQ*(1.+uW*(.07*sin(th*3.+uK*5.)+.045*sin(th*2.-uK*7.)));
float w=r*.16+12.,g=clamp((l-r)/w,0.,1.);
vec3 c=vec3(texture(uT,fold(src(v,l,r,.95))).r,texture(uT,fold(src(v,l,r,.97))).g,texture(uT,fold(src(v,l,r,.99))).b);
float rim=exp(-pow((l-r)/(w*.22),2.)),halo=exp(-max(l-r,0.)/w);
float lu=uG*smoothstep(.45,.9,dot(c,vec3(.299,.587,.114)));vec3 ad=c*halo*.9+vec3(.16,.55,.36)*rim*.55*min(1.,r/60.);vec3 gl=mix(c*mix(vec3(1.),vec3(.42,.80,.62),halo*.92),vec3(.106,.416,.298),rim*.75);c=mix(c+ad,gl,lu);c*=mix(.55,1.,smoothstep(0.,.12,g));
float m=smoothstep(r-1.2,r+1.2,l);o=vec4(min(c,1.),1.)*m;}`;

export type Point = { x: number; y: number };

export function createPortal(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!gl) return null;
  const { program, uniforms: u } = createProgram(
    gl,
    "in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",
    FRAGMENT,
  );
  fullScreenTriangle(gl);
  gl.useProgram(program);
  const texture = createTexture(gl);

  return function open(picture: HTMLCanvasElement, at: Point, glass: number) {
    const { width, height } = viewport();
    const far = Math.hypot(Math.max(at.x, width - at.x), Math.max(at.y, height - at.y)) * 1.1 + 30;
    canvas.width = picture.width;
    canvas.height = picture.height;
    const ratio = picture.width / width;
    gl.viewport(0, 0, canvas.width, canvas.height);
    uploadImage(gl, texture, picture, false);
    gl.uniform2f(u.uR, canvas.width, canvas.height);
    gl.uniform1f(u.uG, glass);

    const put = (radius: number, wobble: number, phase: number) => {
      const drift = smooth(clamp(radius / (far * 0.5), 0, 1));
      gl.uniform2f(u.uP, mix(at.x, width / 2, drift) * ratio, mix(at.y, height / 2, drift) * ratio);
      gl.uniform1f(u.uQ, radius * ratio);
      gl.uniform1f(u.uW, wobble);
      gl.uniform1f(u.uK, phase);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const ease = (x: number) =>
      x < 0.55 ? 0.34 * (1 - (1 - x / 0.55) ** 2.4) : mix(0.34, 1, ((x - 0.55) / 0.45) ** 2.2);

    return (x: number) =>
      put(Math.max(0.01, ease(x) * far), Math.max(0, 1 - x * 0.75) * Math.min(1, x * 12), x * 1.4);
  };
}
