import { useEffect, useId, useRef, useState } from "react";

// Chromium can bend the page behind an element with an SVG filter, which gives
// real lens edges. Other browsers get the plain frosted version from the CSS.
const canBend = typeof navigator !== "undefined" && Boolean(navigator.userAgentData);

function lensMap(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(w, h);
  const r = h / 2;
  const bezel = h * 0.42;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const cx = Math.min(Math.max(x + 0.5, r), w - r);
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - r;
      const dist = Math.hypot(dx, dy) || 1;
      const depth = r - dist;
      const k = depth < 0 ? 0 : Math.max(0, 1 - depth / bezel) ** 2.2;
      const i = (y * w + x) * 4;
      image.data[i] = 128 - (dx / dist) * k * 127;
      image.data[i + 1] = 128 - (dy / dist) * k * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

export default function Glass({ as: Tag = "div", className = "", children, ...props }) {
  const ref = useRef(null);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [lens, setLens] = useState(null);

  useEffect(() => {
    if (!canBend) return;
    const observer = new ResizeObserver(() => {
      const w = Math.round(ref.current.offsetWidth);
      const h = Math.round(ref.current.offsetHeight);
      if (w && h) setLens({ w, h, map: lensMap(w, h) });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`glass ${className}`}
      style={lens ? { backdropFilter: `blur(5px) url(#lens-${id}) brightness(0.3) saturate(1.6)` } : undefined}
      {...props}
    >
      {lens && (
        <svg className="lens" aria-hidden="true">
          <filter id={`lens-${id}`} x="0" y="0" width={lens.w} height={lens.h} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feImage href={lens.map} x="0" y="0" width={lens.w} height={lens.h} result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="46" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      {children}
    </Tag>
  );
}
