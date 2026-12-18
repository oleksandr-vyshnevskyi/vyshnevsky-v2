const script = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(!document.createElement("canvas").getContext("webgl2"))return;d.setAttribute("data-gl","");setTimeout(function(){if(!document.querySelector("[data-lens]"))d.removeAttribute("data-gl")},4000)}catch(e){}})()`;

export function MotionFlag() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
