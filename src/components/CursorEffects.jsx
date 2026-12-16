
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function CursorEffects() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");

    const updateDevice = () => setIsDesktop(media.matches);

    updateDevice();
    media.addEventListener("change", updateDevice);

    return () => media.removeEventListener("change", updateDevice);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const handleMouseMove = (event) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () =>
      window.removeEventListener("mousemove", handleMouseMove);
  }, [isDesktop]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollable > 0
          ? (window.scrollY / scrollable) * 100
          : 0;

      setScrollProgress(progress);
      setShowTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {isDesktop && (
        <div
          className="custom-cursor"
          style={{
            transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          }}
        />
      )}

      {showTop && (
        <button
          className="back-to-top"
          onClick={goToTop}
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <ArrowUp size={24} strokeWidth={2.5} />
          <span>TOP</span>
        </button>
      )}
    </>
  );
}
