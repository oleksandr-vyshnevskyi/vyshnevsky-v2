import { viewport } from "@/lib/math";
import { pixelRatio } from "./gl";

const MAX_RATIO = 1.5;

type Box = DOMRect;

const visible = (box: Box) => {
  const { width, height } = viewport();
  return (
    box.width > 0 &&
    box.height > 0 &&
    box.bottom > 0 &&
    box.top < height &&
    box.right > 0 &&
    box.left < width
  );
};

function drawCover(
  pen: CanvasRenderingContext2D,
  source: CanvasImageSource,
  width: number,
  height: number,
  element: HTMLElement,
  style: CSSStyleDeclaration,
) {
  const box = element.getBoundingClientRect();
  const frame = element.parentElement?.getBoundingClientRect() ?? box;
  const radius = parseFloat(style.borderTopLeftRadius) || 0;
  const parentRadius = element.parentElement
    ? parseFloat(getComputedStyle(element.parentElement).borderTopLeftRadius) || 0
    : 0;
  const clip = {
    left: Math.max(box.left, frame.left),
    top: Math.max(box.top, frame.top),
    right: Math.min(box.right, frame.right),
    bottom: Math.min(box.bottom, frame.bottom),
  };
  pen.save();
  pen.beginPath();
  pen.roundRect(
    clip.left,
    clip.top,
    clip.right - clip.left,
    clip.bottom - clip.top,
    Math.max(radius, parentRadius),
  );
  pen.clip();
  const fit = style.objectFit === "cover" || style.objectFit === "contain";
  const scale = fit
    ? (style.objectFit === "cover" ? Math.max : Math.min)(box.width / width, box.height / height)
    : 1;
  const [px, py] = style.objectPosition.split(" ").map((value) => parseFloat(value) / 100);
  if (fit) {
    pen.drawImage(
      source,
      box.left + (box.width - width * scale) * (px || 0),
      box.top + (box.height - height * scale) * (py || 0),
      width * scale,
      height * scale,
    );
  } else {
    pen.drawImage(source, box.left, box.top, box.width, box.height);
  }
  pen.restore();
}

export function snapshot(roots: Element[], background = "#ecefec") {
  const ratio = Math.min(pixelRatio(), MAX_RATIO);
  const { width, height } = viewport();
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const pen = canvas.getContext("2d");
  if (!pen) return canvas;
  pen.scale(ratio, ratio);
  pen.fillStyle = background;
  pen.fillRect(0, 0, width, height);
  const range = document.createRange();

  const walk = (element: Element, alpha: number) => {
    const style = getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden") return;
    alpha *= Number(style.opacity);
    if (alpha < 0.01) return;
    const box = element.getBoundingClientRect();
    pen.globalAlpha = alpha;

    if (element instanceof SVGSVGElement) {
      if (!visible(box)) return;
      const view = element.viewBox.baseVal;
      const scale = view && view.width ? box.width / view.width : 1;
      pen.save();
      pen.translate(box.left, box.top);
      pen.scale(scale, scale);
      element.querySelectorAll("path").forEach((path) => {
        const fill = path.getAttribute("fill");
        const shape = new Path2D(path.getAttribute("d") ?? "");
        if (fill === "none") {
          pen.strokeStyle = style.color;
          pen.lineWidth = Number(path.getAttribute("stroke-width") ?? 1.5);
          pen.stroke(shape);
        } else {
          pen.fillStyle =
            !fill || fill === "currentColor"
              ? style.color
              : fill.startsWith("var(")
                ? getComputedStyle(path).fill
                : fill;
          pen.fill(shape, (path.getAttribute("fill-rule") as CanvasFillRule) ?? "nonzero");
        }
      });
      pen.restore();
      return;
    }
    if (!visible(box) && !element.children.length) return;

    if (element instanceof HTMLImageElement) {
      if (element.complete && element.naturalWidth && !element.hidden) {
        drawCover(pen, element, element.naturalWidth, element.naturalHeight, element, style);
      }
      return;
    }
    if (element instanceof HTMLVideoElement) {
      if (element.readyState >= 2) {
        drawCover(pen, element, element.videoWidth, element.videoHeight, element, style);
      }
      return;
    }
    if (element instanceof HTMLCanvasElement) {
      if (visible(box)) pen.drawImage(element, box.left, box.top, box.width, box.height);
      return;
    }

    if (visible(box) && style.backgroundColor !== "rgba(0, 0, 0, 0)") {
      pen.fillStyle = style.backgroundColor;
      pen.beginPath();
      pen.roundRect(
        box.left,
        box.top,
        box.width,
        box.height,
        Math.min(parseFloat(style.borderTopLeftRadius) || 0, box.height / 2),
      );
      pen.fill();
    }
    if (visible(box) && parseFloat(style.borderTopWidth)) {
      pen.fillStyle = style.borderTopColor;
      pen.fillRect(box.left, box.top, box.width, 1);
    }
    if (visible(box) && parseFloat(style.borderBottomWidth)) {
      pen.fillStyle = style.borderBottomColor;
      pen.fillRect(box.left, box.bottom - 1, box.width, 1);
    }
    if (visible(box) && style.backgroundImage.startsWith("linear-gradient(rgb")) {
      pen.fillStyle = style.color;
      pen.fillRect(
        box.left,
        box.top + box.height / 2 + parseFloat(style.fontSize) * 0.72,
        box.width,
        1,
      );
    }

    for (const node of element.childNodes) {
      if (node instanceof Element) {
        walk(node, alpha);
        pen.globalAlpha = alpha;
      } else if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
        pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        pen.fillStyle = style.color;
        if ("letterSpacing" in pen) {
          pen.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
        }
        const text = node.textContent;
        for (const match of text.matchAll(/\S+/g)) {
          range.setStart(node, match.index);
          range.setEnd(node, match.index + match[0].length);
          const word = range.getBoundingClientRect();
          if (!visible(word)) continue;
          const metrics = pen.measureText(match[0]);
          const ascent = metrics.fontBoundingBoxAscent;
          const descent = metrics.fontBoundingBoxDescent;
          pen.fillText(
            match[0],
            word.left,
            word.top + (word.height - ascent - descent) / 2 + ascent,
          );
        }
      }
    }
  };

  roots.forEach((root) => walk(root, 1));
  return canvas;
}
