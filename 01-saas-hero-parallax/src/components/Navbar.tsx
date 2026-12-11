import { useState } from "react";
import { MIcon } from "./MIcon";
import { AnimatedText } from "./AnimatedText";
import { SecondaryButton } from "./SecondaryButton";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

const navItems = [
  { name: "身体百科", href: "#about" },
  { name: "潮汐节律", href: "#features" },
  { name: "成长护己", href: "#what-you-get" },
  { name: "少女心事", href: "#pricing" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.slice(1);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-transparent">
      <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between px-6 lg:px-0">
        <a href="/" className="flex items-center gap-2 text-foreground">
          <MIcon name="spa" size={20} />
          <span className="text-base font-semibold tracking-tight">汐屿</span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="text-sm text-landing-text hover:text-foreground transition-colors"
            >
              <AnimatedText>{item.name}</AnimatedText>
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href="/auth"
            className="text-sm text-landing-text hover:text-foreground transition-colors"
          >
            <AnimatedText>登录</AnimatedText>
          </a>
          <SecondaryButton href="/auth" size="sm">
            步入汐屿
          </SecondaryButton>
        </div>

        <div className="lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="打开菜单"
                className="inline-flex items-center justify-center text-foreground"
              >
                <MIcon name="menu" size={24} />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col pt-12">
              <div className="flex flex-col gap-5">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className="text-sm text-landing-text hover:text-foreground transition-colors"
                  >
                    <AnimatedText>{item.name}</AnimatedText>
                  </a>
                ))}
                <a
                  href="/auth"
                  onClick={() => setOpen(false)}
                  className="text-sm text-landing-text hover:text-foreground transition-colors"
                >
                  <AnimatedText>登录</AnimatedText>
                </a>
                <div className="pt-2">
                  <SecondaryButton href="/auth" size="sm">
                    步入汐屿
                  </SecondaryButton>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};
