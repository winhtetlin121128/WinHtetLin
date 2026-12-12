
import { motion, useScroll, useSpring } from "motion/react";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-18 left-0 right-0 h-[3px] bg-[#142f49] origin-left z-[100]"
      style={{ scaleX }}
    />
  );
}

export default ScrollProgress;
