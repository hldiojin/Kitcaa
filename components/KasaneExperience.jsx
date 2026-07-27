"use client";
import { useEffect, useRef } from "react";

/**
 * Boots the Three.js + GSAP scene and wires the page interactions
 * (accordion, menu, scroll-callout reveals, canvas fade). Everything WebGL
 * needs `window`, so the scene module is dynamically imported inside the
 * effect — never at module top level / during SSR. Renders nothing itself;
 * it operates on the server-rendered DOM (same approach as the standalone).
 */
export default function KasaneExperience() {
  const booted = useRef(false);

  useEffect(() => {
    if (booted.current) return; // guard against any double-invoke
    booted.current = true;

    let scene = null;
    let lenis = null;
    let tickerFn = null;
    const triggers = [];
    let cleanupExtra = () => {};

    (async () => {
      const [{ gsap }, stMod, sceneMod, lenisMod] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("@/lib/kasane-scene.js"),
        import("lenis"),
      ]);
      const ScrollTrigger = stMod.ScrollTrigger || stMod.default;
      gsap.registerPlugin(ScrollTrigger);
      const { initKasaneScene } = sceneMod;

      /* ---- Lenis inertia smooth scroll, driven by GSAP's ticker so the
             3D scroll-scrub (ScrollTrigger) stays perfectly in sync ---- */
      const Lenis = lenisMod.default || lenisMod.Lenis;
      lenis = new Lenis({ duration: 1.1, smoothWheel: true, touchMultiplier: 1.5 });
      lenis.on("scroll", ScrollTrigger.update);
      tickerFn = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);

      /* ---- accordion ---- */
      const acc = document.getElementById("accordion");
      const onAcc = [];
      acc?.querySelectorAll(".acc-item").forEach((item) => {
        const head = item.querySelector(".acc-head");
        const body = item.querySelector(".acc-body");
        const handler = () => {
          const open = item.classList.contains("open");
          acc.querySelectorAll(".acc-item").forEach((o) => {
            o.classList.remove("open");
            o.querySelector(".acc-body").style.maxHeight = null;
          });
          if (!open) {
            item.classList.add("open");
            body.style.maxHeight = body.scrollHeight + "px";
          }
        };
        head.addEventListener("click", handler);
        onAcc.push(() => head.removeEventListener("click", handler));
      });

      /* ---- callout reveals along the 3D timeline ----
         Cửa sổ hiển thị của mỗi khối rộng 13% chiều cao khối cuộn, còn các mốc
         data-at cách nhau 15% — vừa đủ để mỗi lúc chỉ có đúng một khối chữ trên
         màn hình, không chồng lên nhau. */
      gsap.utils.toArray(".callout").forEach((el) => {
        const at = parseFloat(el.dataset.at);
        gsap.set(el, { y: 24 });
        triggers.push(
          ScrollTrigger.create({
            trigger: "#threeDScrollSection",
            start: () => `top+=${at * 100 - 6}% top`,
            end: () => `top+=${at * 100 + 7}% top`,
            // overwrite: cuộn nhanh có thể nhảy qua trọn cửa sổ trong một frame,
            // khi đó onEnter và onLeave cùng chạy. Không dập tween cũ thì tween
            // hiện (0.7s) sống lâu hơn tween ẩn (0.5s) và kéo chữ hiện lại.
            onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", overwrite: true }),
            onLeave: () => gsap.to(el, { opacity: 0, y: -18, duration: 0.5, overwrite: true }),
            onEnterBack: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.5, overwrite: true }),
            onLeaveBack: () => gsap.to(el, { opacity: 0, y: 24, duration: 0.4, overwrite: true }),
          })
        );
      });

      /* ---- chú giải lớp switch: hiện đúng quãng camera đi ngang lớp switch ---- */
      const legend = document.getElementById("switchLegend");
      const section = document.querySelector("#threeDScrollSection");
      if (legend && section) {
        // data-from/to là tiến độ của cảnh 3D (0→1 theo scrub). ScrollTrigger lại
        // tính "%" theo chiều cao phần tử, trong khi quãng scrub chỉ dài bằng
        // (chiều cao − 1 màn hình) — không quy đổi thì bảng hiện sớm ~16%.
        const pct = (p) => p * (1 - window.innerHeight / section.offsetHeight) * 100;
        triggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: () => `top+=${pct(parseFloat(legend.dataset.from))}% top`,
            end: () => `top+=${pct(parseFloat(legend.dataset.to))}% top`,
            onToggle: (self) => legend.classList.toggle("on", self.isActive),
          })
        );
      }

      /* ---- fade the fixed canvas out once the 3D timeline is done ---- */
      const canvas = document.getElementById("scene-canvas");
      triggers.push(
        ScrollTrigger.create({
          trigger: "#feelplay",
          start: "top center",
          onEnter: () => canvas && (canvas.style.opacity = 0),
          onLeaveBack: () => canvas && (canvas.style.opacity = 1),
        })
      );

      /* ---- boot the 3D scene ---- */
      const fill = document.getElementById("loaderFill");
      const pct = document.getElementById("loaderPct");
      const loader = document.getElementById("loader");

      try {
        scene = await initKasaneScene({
          canvas,
          assetBase: "/assets",
          triggerSelector: "#threeDScrollSection",
          onProgress: (p) => {
            if (fill) fill.style.right = 100 - p + "%";
            if (pct) pct.textContent = p;
          },
          onReady: () => {
            canvas?.classList.add("ready");
            setTimeout(() => {
              loader?.classList.add("hidden");
              ScrollTrigger.refresh();
            }, 500);
            document.querySelectorAll(".fp-card video").forEach((v) => {
              new IntersectionObserver(
                (es) => es.forEach((e) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause())),
                { threshold: 0.3 }
              ).observe(v);
            });
          },
        });
      } catch (err) {
        console.error("Kitca — scene 3D lỗi:", err);
        if (pct) pct.textContent = "lỗi";
      }

      cleanupExtra = () => {
        onAcc.forEach((f) => f());
      };
    })();

    return () => {
      cleanupExtra();
      triggers.forEach((t) => t.kill && t.kill());
      scene?.dispose?.();
      if (tickerFn) import("gsap").then(({ gsap }) => gsap.ticker.remove(tickerFn));
      lenis?.destroy?.();
    };
  }, []);

  return null;
}
