import Script from "next/script";

const script = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var f;try{f=localStorage.getItem("ov-webgl")==="force"}catch(e){}var g=document.createElement("canvas").getContext("webgl2");if(!g)return;var i=g.getExtension("WEBGL_debug_renderer_info");if(!f&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(g.getParameter(i?i.UNMASKED_RENDERER_WEBGL:g.RENDERER))))return;d.setAttribute("data-gl","");setTimeout(function(){if(!document.querySelector("[data-lens]"))d.removeAttribute("data-gl")},4000)}catch(e){}})()`;

export function MotionFlag() {
  return (
    <Script id="motion-flag" strategy="beforeInteractive">
      {script}
    </Script>
  );
}
