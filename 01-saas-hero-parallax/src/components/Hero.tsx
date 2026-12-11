import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeUp } from "./FadeUp";
import { HeroBadge } from "./HeroBadge";
import { PrimaryButton } from "./PrimaryButton";
import { DashboardMock } from "./DashboardMock";

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260521_014404_fadafdb1-4df6-4699-be9c-77d25f39a3d0.mp4";
const GRASS_IMG =
  "https://miptxtnhvjrkpmnjgdhk.supabase.co/storage/v1/object/public/training-assets/landing%2Fhero-bottom-bg.png";

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const dashboardY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const grassY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={sectionRef} id="hero" className="relative w-full min-h-screen">
      <video
        src={HERO_VIDEO}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 flex flex-col items-center text-center px-4 sm:px-6 pt-28 sm:pt-36 md:pt-44 max-w-[980px] mx-auto"
      >
        <FadeUp delay={0}>
          <HeroBadge>Always here, quietly by your side</HeroBadge>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h1 className="mt-8 text-foreground text-[38px] sm:text-[52px] md:text-[64px] leading-[1.05] tracking-[-0.03em] max-w-[960px] text-balance">
            <span className="inline-block">从青涩生长到</span>
            <span className="inline-block">每次潮汐，</span>
            <span className="inline-block">一座安放身体与</span>
            <span className="inline-block">心事的秘密基地</span>
          </h1>
        </FadeUp>
        <FadeUp delay={0.2}>
          <p className="mt-6 text-landing-text text-base sm:text-lg leading-[1.5] max-w-[520px] text-balance">
            <span className="inline-block">记下每一次</span>
            <span className="inline-block">拔节与潮汐，</span>
            <span className="inline-block">在变化前轻声提醒；</span>
            <span className="inline-block">陪你读懂身体、</span>
            <span className="inline-block">学会护己，</span>
            <span className="inline-block">也安放隐秘心事。</span>
          </p>
        </FadeUp>
        <FadeUp delay={0.3} className="mt-10">
          <PrimaryButton as="button">推开这扇门</PrimaryButton>
        </FadeUp>
      </motion.div>

      <motion.div
        style={{ y: dashboardY }}
        className="relative z-10 mt-8 sm:mt-10 md:mt-12 px-4 sm:px-6"
      >
        <DashboardMock />
      </motion.div>

      <motion.img
        src={GRASS_IMG}
        alt=""
        aria-hidden
        style={{ y: grassY }}
        className="pointer-events-none select-none absolute left-0 right-0 bottom-[-40px] sm:bottom-[-100px] lg:bottom-[-220px] w-full z-30 object-cover"
      />
    </section>
  );
};
