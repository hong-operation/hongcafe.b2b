import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const INTERVAL_MS = 2500;
const TRANSITION_MS = 600;

type GalleryImage = { src: string; title: string };
type Props = {
  images: GalleryImage[];
  mobile: boolean;
  previewOpen: boolean;
  onOpen: (index: number) => void;
};

const wrap = (index: number, count: number) => ((index % count) + count) % count;

// Only used on the UniTaro page; no global CSS or additional packages.
export default function UniTaroCarousel({ images, mobile, previewOpen, onOpen }: Props) {
  const count = images.length;
  const canSlide = count > (mobile ? 1 : 3);
  const copies = canSlide ? Math.min(3, count) : 0;
  const [position, setPosition] = useState(copies);
  const positionRef = useRef(copies);
  const busy = useRef(false);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [moving, setMoving] = useState(false);
  const [manualPause, setManualPause] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hover, setHover] = useState(false);
  const [touching, setTouching] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const [manualRevision, setManualRevision] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const startTouch = useRef<{ x: number; y: number } | null>(null);
  const suppressClickUntil = useRef(0);
  const activeIndex = count ? wrap(position - copies, count) : 0;
  const gap = mobile ? 12 : 18;
  // 3 images fit exactly on desktop; 88% of the viewport on mobile with a peek of the next image.
  const slidePercent = mobile && canSlide ? 88 : 100 / (mobile ? 1 : Math.max(1, Math.min(3, count)));
  const stepPixels = mobile ? (canSlide ? gap : 0) : gap / Math.max(1, Math.min(3, count));
  const slideWidth = mobile
    ? `${slidePercent}%`
    : `calc(${slidePercent}% - ${gap - stepPixels}px)`;

  const settle = useCallback(() => {
    if (settleTimer.current !== null) clearTimeout(settleTimer.current);
    settleTimer.current = null;
    if (!busy.current) return;
    const normalized = copies + wrap(positionRef.current - copies, count);
    positionRef.current = normalized;
    setMoving(false);
    setPosition(normalized);
    busy.current = false;
  }, [copies, count]);

  const move = useCallback((direction: number) => {
    if (!canSlide || busy.current) return;
    busy.current = true;
    const target = positionRef.current + direction;
    positionRef.current = target;
    setMoving(!reducedMotion);
    setPosition(target);
    // Fallback also covers a transition interrupted by tab visibility or reduced motion.
    settleTimer.current = setTimeout(settle, reducedMotion ? 0 : TRANSITION_MS + 45);
  }, [canSlide, reducedMotion, settle]);

  const manualMove = (direction: number) => {
    move(direction);
    setManualRevision(value => value + 1);
  };

  useEffect(() => {
    const node = viewport.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.15), { threshold: [0, 0.15] });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => {
      setReducedMotion(media.matches);
      if (media.matches) setManualPause(true);
    };
    const onVisibility = () => setPageVisible(!document.hidden);
    media.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      media.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!canSlide || manualPause || hover || touching || keyboardFocus || !inView || !pageVisible || previewOpen) return;
    const timer = setInterval(() => move(1), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [canSlide, manualPause, hover, touching, keyboardFocus, inView, pageVisible, previewOpen, move, manualRevision]);

  useEffect(() => () => {
    if (settleTimer.current !== null) clearTimeout(settleTimer.current);
  }, []);

  // Finish an already-started move before the photo is opened, then keep that position on close.
  useEffect(() => {
    if (previewOpen && busy.current) settle();
  }, [previewOpen, settle]);

  if (!count) return null;
  const slots = Array.from({ length: count + copies * 2 }, (_, i) => wrap(i - copies, count));
  const controlStyle: CSSProperties = {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    width: 44, height: 44, flexShrink: 0, padding: 0, borderRadius: "50%",
    border: "1px solid #D9D3C8", background: "#FFFFFF", color: "#715A3C", cursor: "pointer",
  };

  return (
    <div
      role="region"
      aria-roledescription="슬라이드"
      aria-label="유니타로 협업 사례 사진"
      onMouseEnter={() => { if (!mobile) setHover(true); }}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={event => setKeyboardFocus(event.target.matches(":focus-visible"))}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          manualMove(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      style={{ minWidth: 0, maxWidth: "100%" }}
    >
      <div
        ref={viewport}
        style={{ overflow: "hidden", touchAction: "pan-y", width: "100%" }}
        onTouchStart={event => {
          if (event.touches.length !== 1) return;
          startTouch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
          suppressClickUntil.current = 0;
          setTouching(true);
        }}
        onTouchEnd={event => {
          const start = startTouch.current;
          const end = event.changedTouches[0];
          if (start && end) {
            const dx = end.clientX - start.x, dy = end.clientY - start.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
              suppressClickUntil.current = Date.now() + 400;
              manualMove(dx < 0 ? 1 : -1);
            }
          }
          startTouch.current = null;
          setTouching(false);
        }}
        onTouchCancel={() => { startTouch.current = null; setTouching(false); }}
        onClickCapture={event => {
          if (Date.now() < suppressClickUntil.current) { event.preventDefault(); event.stopPropagation(); }
        }}
      >
        <div
          onTransitionEnd={event => { if (event.target === event.currentTarget && event.propertyName === "transform") settle(); }}
          style={{
            display: "flex", width: "100%", gap, alignItems: "stretch",
            transform: `translate3d(calc(${-position * slidePercent}% - ${position * stepPixels}px), 0, 0)`,
            transition: moving ? `transform ${TRANSITION_MS}ms ease-in-out` : "none",
          }}
        >
          {slots.map((index, slot) => {
            const image = images[index];
            const visible = slot >= position && slot < position + (mobile ? 2 : 3);
            return (
              <button
                type="button"
                key={slot}
                tabIndex={visible ? 0 : -1}
                aria-hidden={!visible}
                aria-label={`${image.title} 크게 보기`}
                onClick={() => onOpen(index)}
                style={{
                  position: "relative", flex: `0 0 ${slideWidth}`, minWidth: 0,
                  aspectRatio: "4 / 3", padding: 0, margin: 0, border: 0,
                  borderRadius: 2, background: "#F5F4F1", overflow: "hidden", cursor: "zoom-in",
                }}
              >
                <img
                  src={image.src} alt={image.title} draggable={false}
                  loading="lazy" decoding="async"
                  style={{ display: "block", width: "100%", height: "100%", objectFit: "contain", userSelect: "none" }}
                />
              </button>
            );
          })}
        </div>
      </div>
      {canSlide && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: mobile ? 8 : 16, marginTop: 24, flexWrap: "wrap" }}>
          <button type="button" aria-label="이전 사진" onClick={() => manualMove(-1)} style={controlStyle}><ChevronLeft size={22} aria-hidden="true" /></button>
          <span aria-label={`전체 ${count}장 중 ${activeIndex + 1}번째 사진`} style={{ color: "#645746", fontSize: 13, fontVariantNumeric: "tabular-nums", minWidth: 42, textAlign: "center" }}>
            {activeIndex + 1} / {count}
          </span>
          <button type="button" aria-label="다음 사진" onClick={() => manualMove(1)} style={controlStyle}><ChevronRight size={22} aria-hidden="true" /></button>
          <button type="button" aria-label={manualPause ? "자동 재생 시작" : "자동 재생 일시 정지"} onClick={() => setManualPause(value => !value)} style={controlStyle}>
            {manualPause ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
}
