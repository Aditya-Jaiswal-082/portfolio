import { PATH, SIZE } from "./components/Logo";

// Turns shapes into evenly spread dots, measured from the middle of the shape.

// Which colour each stroke of the logo gets: the J in coral, the bar in blue
const strokes = PATH.split("M").slice(1).map((d) => `M${d}`);
const colourOf = [1, 1, 0, 0, 0, 2];

const thin = (spots, count) => {
  const step = spots.length / Math.min(count, spots.length);
  const chosen = [];
  for (let i = 0; i < spots.length; i += step) chosen.push(spots[Math.floor(i)]);
  return chosen;
};

function read(ctx, tag, spots) {
  const { width, height } = ctx.canvas;
  const { data } = ctx.getImageData(0, 0, width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 120) spots.push([x / width - 0.5, y / height - 0.5, tag]);
    }
  }
}

function board(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(w);
  canvas.height = Math.ceil(h);
  return canvas.getContext("2d", { willReadFrequently: true });
}

export function sampleLogo(count) {
  const scale = 0.3;
  const ctx = board(SIZE[0] * scale, SIZE[1] * scale);
  const spots = [];
  strokes.forEach((d, s) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.scale(scale, scale);
    ctx.fill(new Path2D(d));
    read(ctx, colourOf[s] ?? 0, spots);
  });
  return thin(spots, count);
}

// What the logo turns into when the role changes: a bar chart, or </>
const shapes = {
  data: (ctx) => {
    [0.36, 0.58, 0.46, 0.94].forEach((h, i) => ctx.fillRect(18 + i * 72, 290 - h * 270, 50, h * 270));
  },
  dev: (ctx) => {
    ctx.lineWidth = 30;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.stroke(new Path2D("M88 78L22 150L88 222M212 78L278 150L212 222M176 52L124 248"));
  },
};

// Gives every particle its own place in the shape. Both lists are matched from
// left to right, so the particles travel a short way instead of crossing over.
export function sampleShape(name, parts) {
  const ctx = board(300, 300);
  shapes[name](ctx);
  const spots = [];
  read(ctx, 0, spots);
  spots.sort((a, b) => a[0] - b[0]);
  const order = parts.map((p, i) => i).sort((a, b) => parts[a].hx - parts[b].hx);
  const places = [];
  order.forEach((part, i) => (places[part] = spots[Math.floor(((i + Math.random()) / order.length) * spots.length)]));
  return places;
}
