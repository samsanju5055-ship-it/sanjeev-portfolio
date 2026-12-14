import { useEffect, useRef, useState } from "react";

/** Becomes true the first time the element is scrolled into view. */
export default function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        watcher.disconnect();
      },
      { threshold: 0.2 },
    );
    watcher.observe(ref.current!);
    return () => watcher.disconnect();
  }, []);
  return [ref, seen] as const;
}
