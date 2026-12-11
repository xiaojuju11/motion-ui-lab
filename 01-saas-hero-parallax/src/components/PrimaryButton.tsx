import * as React from "react";
import { AnimatedText } from "./AnimatedText";

export const PrimaryButton = ({
  children,
  as = "button",
  href,
  onClick,
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  as?: "button" | "a";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}) => {
  const classes = `inline-flex items-center justify-center rounded-full bg-white/80 hover:bg-white text-black leading-none transition-colors h-12 px-9 text-sm font-medium ${className}`;

  if (as === "a" || href) {
    return (
      <a href={href ?? "#"} onClick={onClick} className={classes}>
        <AnimatedText>{children}</AnimatedText>
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      <AnimatedText>{children}</AnimatedText>
    </button>
  );
};
