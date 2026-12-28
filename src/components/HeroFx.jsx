import { useEffect, useRef } from "react";
import { SIZE } from "./Logo";
import { onScreen, whenSeen } from "../motion";
import { sampleLogo, sampleShape } from "../particles";
import { stage } from "../stage";
import { isTouch, tilt } from "../touch";

// One canvas behind the hero text does two things.
// 1. The AJ logo as particles: they flow around the pointer and close again.
// 2. Venom: near the name, the pointer grows ink tendrils that stick to the
//    letters and pull on them. The other text and buttons lean along.

const REACH = 250;
const TENDRILS = 8;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (t) => Math.max(0, Math.min(1, t));
const ease = (t) => t * t * (3 - 2 * t);

// On a phone nothing hovers, so the effects play by themselves: an unseen
// finger circles inside the logo, then runs along the name. Milliseconds.
const GUIDE = { wait: 900, logo: 5200, move: 900, name: 4600, rest: 1900 };
const LOOP = GUIDE.logo + GUIDE.move + GUIDE.name + GUIDE.rest;
// After a real touch, wait this long before playing again
const QUIET = 2600;

// Changing role, in milliseconds: turn into the new shape, hold it until the
// ink has passed, then go back to being the logo.
const TURN = 260;
const HOLD = 1700;
const RETURN = 520;
const LATE = 700;


export default function HeroFx({ theme, role, slot, name, area }) {
  const ref = useRef(null);
  const live = useRef({});

  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    live.current.colours = ["--ink", "--coral", "--logo-blue"].map((v) => css.getPropertyValue(v).trim());
  }, [theme]);

  // Changing role turns the logo into a bar chart or </>, and back again
  const lastRole = useRef(role);
  useEffect(() => {
    if (lastRole.current === role) return;
    lastRole.current = role;
    live.current.measure?.();
    live.current.turnInto?.(role);
  }, [role]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const spots = sampleLogo(innerWidth < 700 ? 2300 : 4600);
    const parts = spots.map(([hx, hy, colour]) => {
      const angle = Math.random() * Math.PI * 2;
      const far = 0.5 + Math.random() * 0.8;
      return { hx, hy, colour, sx: Math.cos(angle) * far, sy: Math.sin(angle) * far, late: Math.random() * 0.45, x: null, y: 0, vx: 0, vy: 0, turn: 0, seed: Math.random() * 7 };
    }).sort((a, b) => a.colour - b.colour);
    const places = { data: sampleShape("data", parts), dev: sampleShape("dev", parts) };
    let turn = null; // { shape, start } while the logo is something else
    let last = 0;
    const pointer = { x: -9999, y: -9999, px: -9999, py: -9999, inside: false };
    const touch = isTouch();
    let guideFrom = 0; // when the unseen finger started
    let linger = 0; // keeps a tap going for a moment after the finger lifts
    let lastY = scrollY;
    let slosh = 0;
    const blob = { x: 0, y: 0, size: 0 };
    let w = 0;
    let h = 0;
    let from;
    let to;
    let anchors = [];
    let letters = [];
    let pulls = [];
    let threads = [];
    let frame = 0;

    const measure = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio || 1, touch ? 1.5 : 2);
      w = box.width;
      h = box.height;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const s = slot.current.getBoundingClientRect();
      const fit = Math.min(s.width / SIZE[0], s.height / SIZE[1]);
      to = { x: s.left - box.left + s.width / 2, y: s.top - box.top + s.height / 2, k: fit };
      from = { x: w / 2, y: innerHeight * 0.44, k: (Math.min(w, innerHeight) * 0.5) / SIZE[0] };

      letters = [...name.current.querySelectorAll(".ch")].map((el) => {
        el.style.transform = "";
        const r = el.getBoundingClientRect();
        return { el, x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, w: r.width, h: r.height, dx: 0, dy: 0 };
      });
      // Places on each letter where a tendril can stick
      anchors = letters.flatMap((l, i) =>
        [[-0.25, -0.12], [0.25, -0.12], [0, 0.04], [-0.25, 0.22], [0.25, 0.22]].map(([ax, ay]) => ({ letter: i, x: l.x + ax * l.w, y: l.y + ay * l.h }))
      );
      pulls = [...area.current.querySelectorAll("[data-pull]")].map((el) => {
        el.style.translate = "";
        const r = el.getBoundingClientRect();
        return { el, x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, hw: r.width / 2, hh: r.height / 2, dx: 0, dy: 0 };
      });
    };

    const drawLogo = (now, steps) => {
      const age = turn ? now - turn.start : 0;
      if (turn && age > HOLD + LATE + RETURN) turn = null;
      const side = Math.min(SIZE[0], SIZE[1]) * mix(from.k, to.k, ease(stage.home));
      const home = ease(stage.home);
      const cx = mix(from.x, to.x, home);
      const cy = mix(from.y, to.y, home);
      const k = mix(from.k, to.k, home);
      const lw = SIZE[0] * k;
      const lh = SIZE[1] * k;
      const moveX = pointer.x - pointer.px;
      const moveY = pointer.y - pointer.py;
      const radius = Math.max(42, lw * 0.145);
      const [ink, coral, blue] = live.current.colours;
      const paint = [ink, coral, blue, "#f2f3f5"];
      const dot = Math.max(1.5, Math.sqrt((lw * lh * 0.36) / parts.length) * 0.92);
      let current = -1;

      // parts is sorted by colour, so the fill rarely changes
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const g = ease(Math.max(0, Math.min(1, (stage.gather * 1.45 - p.late) / 1)));
        // At rest, every particle keeps turning in a tiny circle of its own
        const spin = now * 0.0016 + p.seed * 3;
        const orbit = calm ? 0 : lw * 0.004;
        let tx = mix(cx + p.sx * w * 0.7, cx + p.hx * lw, g) + Math.cos(spin) * orbit;
        let ty = mix(cy + p.sy * h * 0.7, cy + p.hy * lh, g) + Math.sin(spin) * orbit;
        // Scrolling makes the particles slosh, and tilting the phone shifts them
        tx += tilt.x * lw * 0.05 * (0.4 + p.late * 2);
        ty += (tilt.y * lh * 0.04 - slosh * 0.9) * (0.4 + p.late * 2.4);
        if (turn) {
          const m = ease(clamp(age / TURN)) * (1 - ease(clamp((age - HOLD - (p.late / 0.45) * LATE) / RETURN)));
          const [mx, my] = turn.shape[i];
          tx = mix(tx, cx + mx * side, m);
          ty = mix(ty, cy + my * side, m);
        }
        // A whirlpool: particles whose place is near the pointer circle it for
        // as long as it stays. The ones closest to it go round fastest.
        const ox = tx - pointer.x;
        const oy = ty - pointer.y;
        const away = Math.hypot(ox, oy);
        if (!calm && away < radius) {
          const near = 1 - away / radius;
          p.turn = (p.turn + steps * 0.05 * (0.25 + near)) % (Math.PI * 2);
          const angle = Math.atan2(oy, ox) + p.turn;
          const ring = away + near * radius * 0.5;
          const pull = Math.min(1, near * 4);
          tx = mix(tx, pointer.x + Math.cos(angle) * ring, pull);
          ty = mix(ty, pointer.y + Math.sin(angle) * ring, pull);
        } else p.turn = 0;
        if (p.x === null || calm) {
          p.x = tx;
          p.y = ty;
        }
        // A slow phone draws fewer frames, so it takes more steps in each one
        for (let n = calm ? 0 : steps; n > 0; n--) {
          p.vx += (tx - p.x) * 0.06;
          p.vy += (ty - p.y) * 0.06;
          // and a moving pointer drags the liquid along with it
          const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (d < radius) {
            const f = (1 - d / radius) ** 2;
            p.vx += moveX * f * 0.22;
            p.vy += moveY * f * 0.22;
          }
          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;
        }
        const size = dot * (0.7 + 0.3 * g) * (1 + Math.min(0.8, Math.hypot(p.vx, p.vy) * 0.03));
        const shade = p.colour === 0 && p.y < stage.edge ? 3 : p.colour;
        if (shade !== current) ctx.fillStyle = paint[(current = shade)];
        ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
      }
    };

    // A strand that is thick at both ends and thin in the middle
    const strand = (x1, y1, x2, y2, bend, r1, r2, thin) => {
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const nx = -(y2 - y1) / len;
      const ny = (x2 - x1) / len;
      const mx = (x1 + x2) / 2 + nx * bend;
      const my = (y1 + y2) / 2 + ny * bend;
      ctx.moveTo(x1 + nx * r1, y1 + ny * r1);
      ctx.quadraticCurveTo(mx + nx * thin, my + ny * thin, x2 + nx * r2, y2 + ny * r2);
      ctx.lineTo(x2 - nx * r2, y2 - ny * r2);
      ctx.quadraticCurveTo(mx - nx * thin, my - ny * thin, x1 - nx * r1, y1 - ny * r1);
      ctx.closePath();
      ctx.moveTo(x2 + r2, y2);
      ctx.arc(x2, y2, r2, 0, 7);
    };

    const drawVenom = (now) => {
      // Finer and shorter on a phone, so the name stays readable
      const fine = touch ? 0.36 : 1;
      const reach = REACH * (touch ? 0.36 : 1);
      const near = pointer.inside
        ? anchors
            .map((a) => ({ a, d: Math.hypot(a.x - pointer.x, a.y - pointer.y) }))
            .filter((v) => v.d < reach)
            .sort((a, b) => a.d - b.d)
        : [];
      // Spread the tendrils over different letters before doubling up
      const used = {};
      const wanted = near.filter(({ a }) => (used[a.letter] = (used[a.letter] ?? 0) + 1) <= 2).slice(0, touch ? 6 : TENDRILS).map((v) => v.a);
      const closeness = near.length ? 1 - near[0].d / reach : 0;

      blob.size = mix(blob.size, closeness > 0.05 ? (7 + closeness * 15) * fine : 0, 0.14);
      if (blob.size < 1) {
        blob.x = pointer.x;
        blob.y = pointer.y;
      }
      blob.x = mix(blob.x, pointer.x, 0.28);
      blob.y = mix(blob.y, pointer.y, 0.28);

      wanted.forEach((a) => {
        if (!threads.some((t) => t.a === a)) threads.push({ a, grow: 0, seed: Math.random() * 10 });
      });
      threads.forEach((t) => (t.grow = mix(t.grow, wanted.includes(t.a) ? 1 : -0.12, wanted.includes(t.a) ? 0.13 : 0.2)));
      threads = threads.filter((t) => t.grow > 0);

      const drag = letters.map(() => 0);
      if (blob.size > 0.6) {
        ctx.fillStyle = live.current.colours[0];
        ctx.beginPath();
        for (const t of threads) {
          const l = letters[t.a.letter];
          const ex = mix(blob.x, t.a.x + l.dx, t.grow);
          const ey = mix(blob.y, t.a.y + l.dy, t.grow);
          const len = Math.hypot(ex - blob.x, ey - blob.y);
          const taut = Math.max(0, 1 - len / (reach * 1.15));
          const bend = Math.sin(now * 0.006 + t.seed) * (4 * fine + len * 0.13) + Math.sin(now * 0.0021 + t.seed * 3) * len * 0.2;
          strand(blob.x, blob.y, ex, ey, bend, blob.size * 0.72, (5 + taut * 9) * fine * t.grow, (1 + taut * 3.5) * Math.max(0.5, fine));
          drag[t.a.letter] += t.grow;
        }
        ctx.fill("nonzero");
        // The body, an uneven drop
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const a = (i / 40) * Math.PI * 2;
          const r = blob.size * (1 + 0.16 * Math.sin(a * 3 + now * 0.007) + 0.1 * Math.sin(a * 5 - now * 0.011));
          ctx.lineTo(blob.x + Math.cos(a) * r, blob.y + Math.sin(a) * r);
        }
        ctx.fill();
      }

      letters.forEach((l, i) => {
        const dx = pointer.x - l.x;
        const dy = pointer.y - l.y;
        const d = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, drag[i] / 2) * Math.max(0, 1 - d / (reach * 1.5));
        l.dx = mix(l.dx, (dx / d) * pull * 20 * (touch ? 0.6 : 1), 0.14);
        l.dy = mix(l.dy, (dy / d) * pull * 20 * (touch ? 0.6 : 1), 0.14);
        const lean = l.dx * 0.32;
        l.el.style.transform = Math.abs(l.dx) + Math.abs(l.dy) > 0.05 ? `translate(${l.dx.toFixed(2)}px, ${l.dy.toFixed(2)}px) skewX(${(-lean).toFixed(2)}deg)` : "";
      });
      // Buttons hold still under a thumb
      if (touch) return;
      pulls.forEach((p) => {
        const ox = Math.max(0, Math.abs(pointer.x - p.x) - p.hw);
        const oy = Math.max(0, Math.abs(pointer.y - p.y) - p.hh);
        const f = pointer.inside ? Math.max(0, 1 - Math.hypot(ox, oy) / 230) : 0;
        p.dx = mix(p.dx, Math.max(-1, Math.min(1, (pointer.x - p.x) / 160)) * f * 9, 0.12);
        p.dy = mix(p.dy, Math.max(-1, Math.min(1, (pointer.y - p.y) / 160)) * f * 9, 0.12);
        p.el.style.translate = Math.abs(p.dx) + Math.abs(p.dy) > 0.05 ? `${p.dx.toFixed(2)}px ${p.dy.toFixed(2)}px` : "";
      });
    };

    // Moves the unseen finger. It gives way at once to a real one.
    const guide = (now) => {
      if (!touch || stage.home !== 1) return;
      if (linger && now > linger) {
        linger = 0;
        onLeave();
        guideFrom = now + QUIET;
      }
      if (pointer.real || turn) {
        guideFrom = Math.max(guideFrom, now + (turn ? 700 : QUIET));
        if (turn && !pointer.real) onLeave();
        return;
      }
      guideFrom ||= now + GUIDE.wait;
      const t = (now - guideFrom) % LOOP;
      if (now < guideFrom || t > LOOP - GUIDE.rest) {
        if (pointer.inside) onLeave();
        return;
      }
      const lw = SIZE[0] * to.k;
      const lh = SIZE[1] * to.k;
      const turnAt = (ms) => ({ x: to.x + Math.sin(ms * 0.0011) * lw * 0.3, y: to.y + Math.sin(ms * 0.0022 + 0.6) * lh * 0.24 });
      const alongName = (u) => {
        const place = u * (letters.length - 1);
        const a = letters[Math.floor(place)];
        const b = letters[Math.min(letters.length - 1, Math.floor(place) + 1)];
        const f = ease(place % 1);
        return { x: mix(a.x, b.x, f), y: mix(a.y, b.y, f) + letters[0].h * (0.62 + 0.1 * Math.sin(now * 0.003)) };
      };
      let at;
      if (t < GUIDE.logo) at = turnAt(t);
      else if (t < GUIDE.logo + GUIDE.move) {
        const f = ease((t - GUIDE.logo) / GUIDE.move);
        const a = turnAt(GUIDE.logo);
        const b = alongName(0);
        at = { x: mix(a.x, b.x, f), y: mix(a.y, b.y, f) };
      } else at = alongName(clamp((t - GUIDE.logo - GUIDE.move) / GUIDE.name));
      if (!pointer.inside) {
        pointer.px = at.x;
        pointer.py = at.y;
      }
      pointer.x = at.x;
      pointer.y = at.y;
      pointer.inside = true;
    };

    const tick = (now) => {
      guide(now);
      slosh = mix(slosh, touch ? Math.max(-40, Math.min(40, scrollY - lastY)) : 0, 0.18);
      lastY = scrollY;
      const steps = Math.max(1, Math.min(4, Math.round((now - last) / 16.7)));
      last = now;
      ctx.clearRect(0, 0, w, h);
      drawLogo(now, steps);
      if ((mouse || touch) && !calm && stage.home === 1) drawVenom(now);
      pointer.px = pointer.x;
      pointer.py = pointer.y;
      frame = !calm && onScreen(canvas) ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const box = canvas.getBoundingClientRect();
      pointer.touch = e.pointerType !== "mouse";
      pointer.real = true;
      linger = 0;
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      if (!pointer.inside) {
        pointer.px = pointer.x;
        pointer.py = pointer.y;
      }
      pointer.inside = pointer.y < h && pointer.y > 0;
    };
    const onLeave = () => {
      pointer.inside = false;
      pointer.real = false;
      pointer.x = pointer.y = pointer.px = pointer.py = -9999;
    };
    // A lifted finger also counts as leaving the page, but onUp handles that
    const onAway = (e) => e.pointerType === "mouse" && onLeave();
    const onUp = (e) => {
      if (e.pointerType === "mouse") return;
      if (e.type === "pointercancel" || !pointer.inside) onLeave();
      else linger = performance.now() + 1500;
    };

    measure();
    const sizes = new ResizeObserver(() => {
      measure();
      wake();
    });
    sizes.observe(area.current);
    sizes.observe(slot.current);
    const unwatch = calm ? () => {} : whenSeen(canvas, wake);
    document.fonts?.ready.then(() => {
      measure();
      wake();
    });
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onMove, { passive: true });
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);
    document.documentElement.addEventListener("pointerleave", onAway);
    live.current.wake = wake;
    live.current.measure = measure;
    live.current.turnInto = (shape) => {
      if (pointer.touch) onLeave(); // the tap on the switch may never report its end
      if (!calm) turn = { shape: places[shape], start: performance.now() };
      wake();
    };
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      unwatch();
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
      document.documentElement.removeEventListener("pointerleave", onAway);
    };
  }, [slot, name, area]);

  // With motion off the logo is drawn once, so redraw it for a new theme
  useEffect(() => live.current.wake?.(), [theme]);

  return <canvas ref={ref} className="fx" aria-hidden="true" />;
}
