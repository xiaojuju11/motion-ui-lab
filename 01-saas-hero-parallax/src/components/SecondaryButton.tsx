import * as React from "react";
import { AnimatedText } from "./AnimatedText";

export const SecondaryButton = ({
  children,
  href,
  size = "sm",
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  size?: "sm";
  onClick?: () => void;
  className?: string;
}) => {
  const sizeClass = size === "sm" ? "h-8 px-4 text-sm" : "h-8 px-4 text-sm";
  const classes = `inline-flex items-center justify-center rounded-full bg-landing-surface hover:bg-landing-surface-hover border border-landing-border text-foreground backdrop-blur-[2.5px] font-medium leading-none transition-colors ${sizeClass} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        <AnimatedText>{children}</AnimatedText>
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      <AnimatedText>{children}</AnimatedText>
    </button>
  );
};
