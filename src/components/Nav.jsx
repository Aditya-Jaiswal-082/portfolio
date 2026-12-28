import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Glass from "./Glass";
import Logo from "./Logo";
import { person } from "../content";
import { centerOf } from "../ink";

const links = [
  ["top", "Home", "M4 11.200L12 4.500l8 6.700V19a1 1 0 0 1-1 1h-4.500v-5.500h-5V20H5a1 1 0 0 1-1-1Z"],
  ["work", "Projects", "M12 4l8.500 4.500L12 13L3.500 8.500ZM4 12.500l8 4.300l8-4.300M4 16.200l8 4.300l8-4.300"],
  ["experience", "Experience", "M5 8h14a1.500 1.500 0 0 1 1.500 1.500V18a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 18V9.500A1.500 1.500 0 0 1 5 8ZM8.500 8V6A1.500 1.500 0 0 1 10 4.500h4A1.500 1.500 0 0 1 15.500 6v2M3.500 13h17"],
  ["skills", "Skills", "M13 3.500L5 13.500h6L10.500 20.500L19 10.500h-6Z"],
  ["contact", "Contact", "M5 5.500h14A1.500 1.500 0 0 1 20.500 7v10a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 17V7A1.500 1.500 0 0 1 5 5.500ZM4 7l8 6l8-6"],
];

// The data view shows experience before projects, so its menu does too
const dataLinks = [0, 2, 1, 3, 4].map((i) => links[i]);

// Icon, gap and side padding of the open item, without its name
const FRAME = 62;

// The bar keeps one width. Opening an item takes the space from the others,
// so nothing outside the bar moves.
function useWidths(bar) {
  const [size, setSize] = useState(null);
  useLayoutEffect(() => {
    const measure = () => {
      const names = {};
      for (const el of bar.current.querySelectorAll(".nav-label > span")) names[el.closest("a").dataset.id] = el.offsetWidth;
      const widest = Math.max(...Object.values(names)) + FRAME;
      const tiny = innerWidth < 350; // no room for Home
      const count = links.length + (tiny ? 0 : 1);
      const closed = innerWidth > 820 ? 56 : Math.min(48, (innerWidth - 34 - widest) / (count - 1));
      setSize({ names, tiny, count, inner: closed * (count - 1) + widest });
    };
    measure();
    document.fonts?.ready.then(measure);
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [bar]);
  return size;
}

export default function Nav({ role, theme, onTheme }) {
  const [active, setActive] = useState("top");
  const bar = useRef(null);
  const chosen = useRef(0); // while a tap is still scrolling the page
  const size = useWidths(bar);

  // Work out where we are from the scroll position itself. That stays right
  // on fast scrolls and when the page changes height.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (chosen.current) return;
      // The last section to have come up past this line, whatever their order
      const passed = links
        .map(([id]) => [id, document.getElementById(id).getBoundingClientRect().top])
        .filter(([, top]) => top <= innerHeight * 0.42)
        .sort((a, b) => a[1] - b[1]);
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? "contact" : (passed.at(-1)?.[0] ?? "top"));
    };
    const queue = () => (frame ||= requestAnimationFrame(update));
    const settle = (wait) => {
      clearTimeout(chosen.current);
      chosen.current = setTimeout(() => {
        chosen.current = 0;
        queue();
      }, wait);
    };
    const onScroll = () => (chosen.current ? settle(140) : queue());
    // A tap goes straight to its item instead of running through the others
    const onPick = (e) => {
      const link = e.target.closest("a[data-id]");
      if (!link) return;
      setActive(link.dataset.id);
      settle(500);
    };
    const box = bar.current;
    const heights = new ResizeObserver(queue);
    heights.observe(document.body);
    box.addEventListener("click", onPick);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", queue);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(chosen.current);
      chosen.current = 0;
      heights.disconnect();
      box.removeEventListener("click", onPick);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", queue);
    };
  }, []);

  const list = role === "data" ? dataLinks : links;
  const shown = size?.tiny ? list.slice(1) : list;
  const at = shown.findIndex(([id]) => id === active);
  const open = size && at >= 0 ? size.names[active] + FRAME : 0;
  const closed = size ? (size.inner - open) / (size.count - (open ? 1 : 0)) : 48;

  return (
    <nav className="nav" aria-label="Main">
      <Glass className="pill pill-name">
        <a className="nav-name" href="#top">
          <Logo className="nav-logo" />
          <span>{person.name}</span>
        </a>
      </Glass>
      <Glass className="pill">
        <div ref={bar} className="nav-bar" style={size && { width: size.inner }}>
          <span className="nav-here" style={{ width: open, transform: `translateX(${Math.max(0, at) * closed}px)`, opacity: open ? 1 : 0 }} />
          {list.map(([id, label, icon]) => {
            const here = id === active;
            return (
              <a
                key={id}
                href={`#${id}`}
                data-id={id}
                data-name={label}
                hidden={size?.tiny && id === "top"}
                aria-current={here ? "true" : undefined}
                style={{ width: here && open ? open : closed }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
                <span className="nav-label" style={{ width: here && size ? size.names[id] + 8 : 0 }}><span>{label}</span></span>
              </a>
            );
          })}
          <button
            type="button"
            className="nav-theme"
            style={{ width: closed }}
            data-name={theme === "dark" ? "Light mode" : "Dark mode"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={(e) => onTheme(centerOf(e.currentTarget))}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3.500c3.400 4.200 6 7.200 6 10.700a6 6 0 0 1-12 0C6 10.700 8.600 7.700 12 3.500Z" />
              <path d="M12 3.500v16.700a6 6 0 0 0 6-6C18 10.700 15.400 7.700 12 3.500Z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </Glass>
    </nav>
  );
}
