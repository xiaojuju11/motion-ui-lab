import * as React from "react";
import { motion } from "framer-motion";

const primaryVariants = {
  rest: { y: 0 },
  hover: { y: -40 },
};

const secondaryVariants = {
  rest: { y: 40 },
  hover: { y: 0 },
};

const textTransition = { duration: 0.2, ease: "easeInOut" as const };

export const AnimatedText = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    initial="rest"
    whileHover="hover"
    animate="rest"
    className={`relative overflow-hidden inline-flex items-center ${className}`}
  >
    <motion.span variants={primaryVariants} transition={textTransition} className="block">
      {children}
    </motion.span>
    <motion.span
      aria-hidden
      variants={secondaryVariants}
      transition={textTransition}
      className="block absolute inset-0 flex items-center justify-center"
    >
      {children}
    </motion.span>
  </motion.div>
);
