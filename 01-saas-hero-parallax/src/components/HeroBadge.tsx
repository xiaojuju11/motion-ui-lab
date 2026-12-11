import * as React from "react";

export const HeroBadge = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center justify-center rounded-full bg-landing-surface border border-landing-border px-4 h-7 text-sm text-landing-text">
    {children}
  </div>
);
