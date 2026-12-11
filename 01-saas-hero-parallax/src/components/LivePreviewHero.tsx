import { useEffect, useRef } from "react";
import { Flower2, Globe, ArrowRight, Instagram, Twitter } from "lucide-react";

const DASHBOARD_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4";

export const LivePreviewHero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number | null = null;
    let timeoutId: number | null = null;
    let isFadingOut = false;

    const cancelPending = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
        timeoutId = null;
      }
    };

    const fadeOpacity = (from: number, to: number, durationMs: number) => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        video.style.opacity = String(from + (to - from) * progress);
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          rafId = null;
        }
      };
      rafId = requestAnimationFrame(step);
    };

    const handleLoadedData = () => {
      video.style.opacity = "0";
      void video.play().catch(() => {});
      fadeOpacity(0, 1, 500);
    };

    const handleTimeUpdate = () => {
      if (
        !isFadingOut &&
        Number.isFinite(video.duration) &&
        video.duration > 0 &&
        video.duration - video.currentTime < 0.55
      ) {
        isFadingOut = true;
        fadeOpacity(Number(video.style.opacity || 1), 0, 500);
      }
    };

    const handleEnded = () => {
      video.style.opacity = "0";
      timeoutId = window.setTimeout(() => {
        video.currentTime = 0;
        isFadingOut = false;
        void video.play().catch(() => {});
        fadeOpacity(0, 1, 500);
      }, 100);
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);

    return () => {
      cancelPending();
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[500px] overflow-hidden rounded-2xl bg-black">
      <video
        ref={videoRef}
        src={DASHBOARD_VIDEO}
        muted
        autoPlay
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover translate-y-[17%]"
        style={{ opacity: 0 }}
      />

      <div className="relative z-10 flex flex-col min-h-full h-full">
        <div className="relative z-20 px-3 sm:px-4 py-3">
          <div className="rounded-full px-2 sm:px-4 py-1.5 flex items-center justify-between max-w-5xl mx-auto">
            <div className="flex items-center gap-3 sm:gap-5">
              <div className="flex items-center gap-2">
                <Flower2 size={14} className="text-white" />
                <span className="text-white font-semibold text-xs sm:text-sm">
                  汐屿手记
                </span>
              </div>
              <div className="hidden md:flex items-center gap-5">
                {[
                  { label: "百科", href: "#features" },
                  { label: "周期", href: "#pricing" },
                  { label: "树洞", href: "#about" },
                ].map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    onClick={(e) => e.preventDefault()}
                    className="text-white/80 hover:text-white text-[11px] font-medium"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="#signup"
                onClick={(e) => e.preventDefault()}
                className="text-white text-[11px] font-medium hidden sm:inline"
              >
                注册
              </a>
              <a
                href="#login"
                onClick={(e) => e.preventDefault()}
                className="liquid-glass rounded-full px-3 sm:px-4 py-1 text-white text-[11px] font-medium"
              >
                登录
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-4 text-center -translate-y-[8%] sm:-translate-y-[15%]">
          <h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white mb-4 sm:mb-5 tracking-tight whitespace-nowrap"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            致每段安静生长的时光
          </h1>

          <div className="max-w-sm w-full space-y-3">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="liquid-glass rounded-full pl-4 pr-1.5 py-1.5 flex items-center gap-2"
            >
              <input
                type="email"
                placeholder="留下邮箱，开启经前提醒与成长来信"
                className="flex-1 bg-transparent text-white placeholder:text-white/40 text-xs focus:outline-none"
              />
              <button
                type="submit"
                aria-label="提交邮箱"
                className="bg-white rounded-full p-1.5 text-black"
              >
                <ArrowRight size={14} />
              </button>
            </form>

            <p className="text-white/80 text-[11px] leading-relaxed px-2">
              记下拔节轨迹、潮汐起伏与心事点滴。在每一次变化来临前，提前收到一份安静的提醒与护己指南。
            </p>

            <button
              type="button"
              className="liquid-glass rounded-full px-5 py-1.5 text-white text-[11px] font-medium hover:bg-white/5 transition-colors"
            >
              汐屿信约
            </button>
          </div>
        </div>

        <div className="relative z-10 flex justify-center gap-2 pb-4 sm:pb-6">
          {[
            { label: "Instagram", Icon: Instagram },
            { label: "Twitter", Icon: Twitter },
            { label: "官网", Icon: Globe },
          ].map(({ label, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              className="liquid-glass rounded-full p-2 text-white/80 hover:text-white hover:bg-white/5 transition-all"
            >
              <Icon size={14} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
