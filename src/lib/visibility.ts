import * as React from "react";

/** Tracks tab visibility so animations and autoplay pause in background tabs. */
export function usePageVisible(): boolean {
  const [visible, setVisible] = React.useState(() =>
    typeof document === "undefined" ? true : !document.hidden,
  );

  React.useEffect(() => {
    const onChange = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  return visible;
}

/** Tracks whether an element is within the viewport (optionally preloaded via rootMargin). */
export function useInView<T extends Element>(
  ref: React.RefObject<T | null>,
  rootMargin = "0px",
): boolean {
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}

/** Latches true once an element comes within rootMargin of the viewport. */
export function useNearViewport<T extends Element>(
  ref: React.RefObject<T | null>,
  rootMargin = "400px",
): boolean {
  const [near, setNear] = React.useState(false);

  React.useEffect(() => {
    if (near) return;
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin, near]);

  return near;
}
