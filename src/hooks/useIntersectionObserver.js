import { useEffect, useRef, useState } from "react";

export function useIntersectionObserver({ options }) {
  const { root = null, rootMargin = "0px", threshold = 0 } = options;

  const ref = useRef(null);
  const observerRef = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    if (typeof window === "undefined" || !("IntersectionObserver" in window))
      return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);

        // if (markers && entry.isIntersecting) {
        //   entry.target.classList.add("marker-visible");
        // }
      },
      { root, rootMargin, threshold }
    );

    observerRef.current = observer;

    const current = ref.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [options, root, rootMargin, threshold]);

  return { ref, isIntersecting, observerRef };
}
