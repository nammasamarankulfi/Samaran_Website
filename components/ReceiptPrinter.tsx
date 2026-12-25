"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion";

const cn = (...classes: (string | undefined | null | false)[]) =>
  classes.filter(Boolean).join(" ");

export interface PrinterItem {
  id: string;
  name: string;
  packSize: string;
  count: number;
  price: number;
}

interface SamaranThermalPrinterProps {
  items: PrinterItem[];
  totalProducts: number;
  cartTotal: number;
  orderCode: string;
  onCheckout: () => void;
  store?: string;
  address?: string;
  continueShoppingHref?: string;
}

type Phase = "idle" | "printing" | "printed" | "torn";

const TEAR_DISTANCE = 68;
const HOLD_FACTOR = 0.24;
const REST = { y: 24, r: -1.8 };
const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

const TEETH_DOWN =
  "conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg)";
const TEETH_UP =
  "conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg)";

const LINES = 18;
const feed = (() => {
  const at = [0];
  const times = [0];
  const weight = Array.from(
    { length: LINES },
    (_, i) => 1 + ((i * 7) % 5) * 0.14 + (i === 4 || i === 11 ? 0.85 : 0),
  );
  const sum = weight.reduce((a, b) => a + b, 0);
  let t = 0;
  weight.forEach((w, i) => {
    at.push((i + 1) / LINES, (i + 1) / LINES);
    times.push(
      (t + Math.min(0.6, w * 0.58)) / sum,
      i === LINES - 1 ? 1 : (t + w) / sum,
    );
    t += w;
  });
  return { at, times };
})();

const formatINR = (amount: number) =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export function SamaranThermalPrinter({
  items,
  totalProducts,
  cartTotal,
  orderCode,
  onCheckout,
  store = "SAMARAN FOODS",
  address = "Ilayankudi, Tamil Nadu",
  continueShoppingHref = "/samaran-dairy-products",
}: SamaranThermalPrinterProps) {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { once: true, amount: 0.25 });

  const [phase, setPhase] = useState<Phase>("idle");
  const now = useRef<Phase>("idle");
  const [dateStr, setDateStr] = useState("Today");

  useEffect(() => {
    const d = new Date();
    setDateStr(
      d.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    );
  }, []);

  const go = (p: Phase) => {
    now.current = p;
    setPhase(p);
  };

  // Live animated LCD total
  const lcdValue = useMotionValue(cartTotal);
  const lcdText = useTransform(lcdValue, (v) => formatINR(v));
  useEffect(() => {
    if (reduce) return lcdValue.set(cartTotal);
    const a = animate(lcdValue, cartTotal, {
      duration: 0.35,
      ease: [0.23, 1, 0.32, 1],
    });
    return () => a.stop();
  }, [cartTotal, lcdValue, reduce]);

  // Paper motion values
  const fed = useMotionValue(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const r = useMotionValue(0);
  const fade = useMotionValue(1);
  const grip = useMotionValue(0);

  const paperTransform = useTransform(
    [fed, x, y, r],
    ([f, dx, dy, deg]: number[]) =>
      `translate(${dx.toFixed(2)}px, calc(${((f - 1) * 100).toFixed(2)}% + ${dy.toFixed(2)}px)) rotate(${deg.toFixed(2)}deg)`,
  );

  const print = useCallback(() => {
    if (now.current !== "idle") return;
    if (reduce) {
      fed.set(1);
      return go("printed");
    }
    go("printing");
    animate(fed, feed.at, {
      duration: 1.9,
      times: feed.times,
      ease: "linear",
      onComplete: () => go("printed"),
    });
  }, [fed, reduce]);

  // Auto print when scrolled into view
  const started = useRef(false);
  useEffect(() => {
    if (!seen || started.current) return;
    const id = window.setTimeout(() => {
      started.current = true;
      print();
    }, 300);
    return () => window.clearTimeout(id);
  }, [seen, print]);

  const settle = (vx = 0, vy = 0) => {
    const s = reduce
      ? { duration: 0 }
      : { type: "spring" as const, duration: 0.5, bounce: 0.25 };
    animate(y, REST.y, { ...s, velocity: vy });
    animate(x, 0, { ...s, velocity: vx });
    animate(r, REST.r, s);
  };

  const tearAndCheckout = () => {
    if (now.current === "torn") return;
    go("torn");
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate?.([10, 16, 12]);
    }
    window.setTimeout(() => {
      onCheckout();
    }, 500);
  };

  const reprint = () => {
    animate(fade, 0, {
      duration: 0.2,
      onComplete: () => {
        fed.set(0);
        x.set(0);
        y.set(0);
        r.set(0);
        fade.set(1);
        go("idle");
        window.setTimeout(() => print(), 120);
      },
    });
  };

  // Drag / Tear Gesture
  const drag = useRef<{
    id: number;
    sx: number;
    sy: number;
    bx: number;
    by: number;
    dx: number;
    dy: number;
    free: boolean;
    held: number;
  } | null>(null);

  const follow = () => {
    const d = drag.current;
    if (!d) return;
    if (!d.free) {
      const pull = d.dy < 0 ? d.dy * 0.05 : d.dy * HOLD_FACTOR;
      y.set(pull);
      x.set(d.dx * 0.03);
      r.set(
        clamp(-d.dx * 0.015 * clamp(d.dy / TEAR_DISTANCE, 0, 1), -2.5, 2.5),
      );
    } else {
      const g = grip.get();
      y.set(d.by + d.dy - g * d.held);
      x.set(d.bx + d.dx * (1 - g * 0.96));
      r.set(clamp(d.dx * 0.035, -8, 8) * (1 - g) + r.get() * g);
    }
  };

  useMotionValueEvent(grip, "change", follow);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (
      (phase !== "printed" && phase !== "torn") ||
      drag.current ||
      (e.pointerType === "mouse" && e.button !== 0)
    )
      return;
    e.currentTarget.setPointerCapture(e.pointerId);
    [x, y, r].forEach((m) => m.stop());
    grip.stop();
    grip.set(0);
    drag.current = {
      id: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      bx: x.get(),
      by: phase === "torn" ? y.get() : 0,
      dx: 0,
      dy: 0,
      free: phase === "torn",
      held: 0,
    };
  };

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.dx = e.clientX - d.sx;
    d.dy = e.clientY - d.sy;
    if (!d.free && d.dy > TEAR_DISTANCE) {
      d.held = d.dy * (1 - HOLD_FACTOR);
      d.free = true;
      grip.set(1);
      if (reduce) grip.set(0);
      else animate(grip, 0, { type: "spring", duration: 0.3, bounce: 0.22 });
      tearAndCheckout();
    }
    follow();
  };

  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    grip.stop();
    if (d.free) return settle(x.getVelocity(), y.getVelocity());
    const s = { type: "spring" as const, duration: 0.38, bounce: 0.3 };
    animate(y, 0, s);
    animate(x, 0, s);
    animate(r, 0, s);
  };

  const buttonLabel = {
    idle: "Print Order Bill",
    printing: "Printing Bill...",
    printed: "Tear & Checkout",
    torn: "Open Checkout Again",
  }[phase];

  const handlePrimaryClick = () => {
    if (phase === "idle") print();
    else if (phase === "printed") {
      settle(0, 220);
      tearAndCheckout();
    } else if (phase === "torn") {
      onCheckout();
    }
  };

  const statusText = {
    idle: "Ready",
    printing: "Printing",
    printed: "Pull to tear",
    torn: "Checkout",
  }[phase];

  const out = phase === "printed" || phase === "torn";
  const cut = phase === "torn";
  const rule = "my-2.5 border-t border-dashed border-[#2a2926]/35";
  const row = "flex justify-between gap-3";

  const seed = [...orderCode].reduce(
    (h, c) => (h * 31 + c.charCodeAt(0)) % 9973,
    7,
  );

  return (
    <div
      className="relative mx-auto w-full max-w-[350px] select-none"
      ref={root}
    >
      {/* --------------------- SAMARAN GREEN PRINTER BODY --------------------- */}
      <motion.div
        className="relative rounded-[28px] bg-[linear-gradient(180deg,#2f6b52,#1d4a38_48%,#143427)] p-4 pb-8 text-[#eaf5ee] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.36),inset_0_-3px_6px_rgba(0,0,0,0.45),0_26px_42px_-22px_rgba(12,44,32,0.85)]"
        animate={{
          y: phase === "printing" && !reduce ? [0, 0.8, 0, 0.5, 0] : 0,
        }}
        transition={
          phase === "printing"
            ? { duration: 0.2, repeat: Infinity, ease: "linear" }
            : { duration: 0.1 }
        }
      >
        {/* Top Branding Strip */}
        <div className="mb-2.5 flex items-center justify-between px-1">
          <span className="text-[10px] font-bold tracking-[0.2em] text-amber-200/90 uppercase">
            Samaran POS-01
          </span>
          <span className="text-[10px] font-medium text-[#b8dcc6]">
            {totalProducts} {totalProducts > 1 ? "Packs" : "Pack"}
          </span>
        </div>

        {/* LCD Display */}
        <div className="flex h-[74px] items-center justify-between rounded-[16px] bg-[#0b1712] px-4 shadow-[inset_0_2px_8px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.16)]">
          <div>
            <p className="text-[11px] font-medium tracking-wider text-[#95c4aa] uppercase">
              Total Payable
            </p>
            <motion.p className="text-[26px] font-bold leading-8 tracking-[-0.03em] tabular-nums text-[#d6fbe4]">
              {lcdText}
            </motion.p>
          </div>
          <p
            role="status"
            className="flex items-center gap-2 text-[12px] font-medium text-[#b8dcc6]"
          >
            {statusText}
            <span
              aria-hidden
              className={cn(
                "size-2.5 rounded-full transition-all duration-200",
                phase === "printing"
                  ? "animate-pulse bg-[#ffc14d] shadow-[0_0_8px_#ffc14d]"
                  : "bg-[#53e08d] shadow-[0_0_8px_#53e08d]",
              )}
            />
          </p>
        </div>

        {/* Cream Tactile Action Button */}
        <button
          type="button"
          onClick={handlePrimaryClick}
          disabled={phase === "printing"}
          className={cn(
            "relative mt-3.5 h-[48px] w-full overflow-hidden rounded-[14px] bg-[linear-gradient(180deg,#fffaf0,#f3e5c7)] text-[15px] font-bold tracking-[-0.01em] text-[#143427] shadow-[inset_0_1px_0_#fff,0_3px_0_#0b2218,0_10px_16px_-6px_rgba(0,0,0,0.45)] outline-none transition-[transform,box-shadow] duration-100 active:translate-y-[2px] active:shadow-[inset_0_1px_0_#fff,0_1px_0_#0b2218] cursor-pointer",
            phase === "printing" && "opacity-80 cursor-wait",
          )}
        >
          <AnimatePresence initial={false}>
            <motion.span
              key={buttonLabel}
              className="absolute inset-0 grid place-items-center"
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: 0.16 }}
            >
              {buttonLabel}
            </motion.span>
          </AnimatePresence>
        </button>

        {/* Paper Output Slot */}
        <div
          aria-hidden
          className="absolute inset-x-5 bottom-[12px] h-[11px] rounded-full bg-[#050b08] shadow-[inset_0_2px_4px_#000,0_1px_0_rgba(255,255,255,0.22)]"
        >
          {cut && (
            <span
              className="absolute inset-x-[14px] top-[5px] h-[8px] bg-[#ebe4d5]"
              style={{
                mask: `${TEETH_DOWN} 50%/9px 100%`,
                WebkitMask: `${TEETH_DOWN} 50%/9px 100%`,
              }}
            />
          )}
        </div>
      </motion.div>

      {/* --------------------------- THERMAL PAPER --------------------------- */}
      <div
        className="relative -mt-[16px] px-[32px]"
        style={{ clipPath: "inset(0 -60px -220px -60px)" }}
      >
        <motion.div
          role="group"
          aria-label={`Receipt from ${store}`}
          aria-hidden={!out}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          style={{
            transform: paperTransform,
            opacity: fade,
            transformOrigin: "50% 0%",
          }}
          className={cn(
            "will-change-transform",
            out && "cursor-grab active:cursor-grabbing",
            phase === "printed" ? "touch-none" : "touch-pan-y",
          )}
        >
          <div className="[filter:drop-shadow(0_1px_1px_rgba(12,44,32,0.2))_drop-shadow(0_16px_18px_rgba(12,44,32,0.22))]">
            {!cut && (
              <span
                aria-hidden
                className="absolute inset-x-0 -top-12 h-[49px] bg-[#f5f0e5]"
              />
            )}
            <div
              className="relative bg-[linear-gradient(180deg,#f5f0e5,#fffdf9_35%,#f7f2e7)] px-5 pb-7 pt-6 font-mono text-[11.5px] leading-[18px] text-[#2a2926]"
              style={
                cut
                  ? {
                      mask: `${TEETH_UP} top/9px 51% repeat-x,${TEETH_DOWN} bottom/9px 51% repeat-x`,
                      WebkitMask: `${TEETH_UP} top/9px 51% repeat-x,${TEETH_DOWN} bottom/9px 51% repeat-x`,
                    }
                  : {
                      mask: `${TEETH_DOWN} 50%/9px 100%`,
                      WebkitMask: `${TEETH_DOWN} 50%/9px 100%`,
                    }
              }
            >
              <p className="text-center font-sans text-[17px] font-extrabold tracking-tight text-[#143427]">
                {store}
              </p>
              <p className="text-center text-[10.5px] text-slate-600">
                {address}
              </p>
              <p className="mt-0.5 text-center text-[10px] font-semibold text-emerald-700">
                ★ நம்ம சமரன் ★
              </p>

              <div className={rule} />
              <p className={row}>
                <span>Bill {orderCode}</span>
                <span>{totalProducts} Packs</span>
              </p>
              <p className="text-[10.5px] text-slate-600">{dateStr}</p>
              <div className={rule} />

              <div className="space-y-1">
                {items.map((item) => (
                  <p key={item.id} className={row}>
                    <span className="truncate">
                      {item.count}× {item.name} ({item.packSize})
                    </span>
                    <span className="shrink-0 tabular-nums font-semibold">
                      {(item.price * item.count).toFixed(2)}
                    </span>
                  </p>
                ))}
              </div>

              <div className={rule} />
              <p className={row}>
                <span>Subtotal</span>
                <span className="tabular-nums">{cartTotal.toFixed(2)}</span>
              </p>
              <p className={cn(row, "text-[10.5px] text-slate-600")}>
                <span>Delivery</span>
                <span>As per location</span>
              </p>

              <p
                className={cn(
                  row,
                  "mt-1.5 text-[15.5px] font-bold text-[#143427]",
                )}
              >
                <span>TOTAL</span>
                <span className="tabular-nums">{formatINR(cartTotal)}</span>
              </p>

              {/* Barcode */}
              <svg
                viewBox="0 0 220 30"
                preserveAspectRatio="none"
                className="mt-3.5 h-[30px] w-full"
                aria-hidden
              >
                {Array.from({ length: 55 }, (_, i) => (
                  <rect
                    key={i}
                    x={i * 4}
                    width={
                      [1.3, 2.6, 1.3, 3.2, 0, 2][
                        (i * 13 + seed + ((i * i) % 7)) % 6
                      ]
                    }
                    height={30}
                    fill="#143427"
                  />
                ))}
              </svg>

              <p className="mt-1.5 text-center text-[10.5px] text-slate-600">
                {phase === "printed"
                  ? "↓ Pull down to tear & order"
                  : "Thank you for choosing Samaran!"}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Slot Shadow */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-[32px] top-0 h-[16px] bg-[linear-gradient(180deg,rgba(12,44,32,0.42),rgba(12,44,32,0))] transition-opacity duration-150",
            (phase === "idle" || cut) && "opacity-0",
          )}
        />
      </div>

      {/* Footer Actions */}
      <div className="mt-8 flex flex-col items-center gap-2">
        {phase === "torn" && (
          <button
            type="button"
            onClick={reprint}
            className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
          >
            Reprint Bill
          </button>
        )}
        <Link
          href={continueShoppingHref}
          className="text-sm font-semibold text-[#1D3C6A] hover:underline"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default SamaranThermalPrinter;
