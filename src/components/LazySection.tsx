import {
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";

/**
 * Defers mounting (and therefore downloading) a below-fold section until it
 * approaches the viewport. Keeps the initial bundle to the hero only, which
 * cuts Total Blocking Time and unused JavaScript on first load.
 *
 * A placeholder with an approximate min-height holds the space so layout
 * does not shift. Any in-page anchor navigation force-mounts every section
 * first, so nav links still land on real content.
 */

let forceMountAll = false;
const listeners = new Set<() => void>();

function mountEverything() {
  if (forceMountAll) return;
  forceMountAll = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

if (typeof window !== "undefined") {
  window.addEventListener("hashchange", mountEverything);
  document.addEventListener(
    "click",
    (event) => {
      const anchor = (event.target as HTMLElement).closest?.('a[href^="#"]');
      if (anchor) mountEverything();
    },
    { capture: true },
  );
}

export function lazySection(
  loader: () => Promise<{ [key: string]: ComponentType }>,
  exportName: string,
  minHeight: string,
): () => ReactNode {
  const Component = lazy(async () => {
    const mod = await loader();
    return { default: mod[exportName] };
  });

  return function LazySection() {
    const ref = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(forceMountAll);

    useEffect(() => {
      if (mounted) return;
      const onForce = () => setMounted(true);
      listeners.add(onForce);
      const el = ref.current;
      let observer: IntersectionObserver | undefined;
      if (el) {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              observer?.disconnect();
              setMounted(true);
            }
          },
          { rootMargin: "1200px 0px" },
        );
        observer.observe(el);
      }
      return () => {
        listeners.delete(onForce);
        observer?.disconnect();
      };
    }, [mounted]);

    if (!mounted) {
      return <div ref={ref} style={{ minHeight }} aria-hidden="true" />;
    }
    return (
      <Suspense fallback={<div style={{ minHeight }} aria-hidden="true" />}>
        <Component />
      </Suspense>
    );
  };
}
