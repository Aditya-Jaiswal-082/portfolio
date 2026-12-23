import { useEffect, useState } from "react";

// True on screens up to the given width. Follows resizing and rotation.
export function useSmall(width = 820) {
  const [small, setSmall] = useState(() => matchMedia(`(max-width: ${width}px)`).matches);
  useEffect(() => {
    const query = matchMedia(`(max-width: ${width}px)`);
    const sync = () => setSmall(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, [width]);
  return small;
}
