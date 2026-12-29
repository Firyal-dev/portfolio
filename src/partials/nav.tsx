"use client";

import { useRef } from "react";
import { MenuIcon } from "lucide-react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_ITEMS } from "@/data/site";

export default function Nav() {
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-50 h-16 bg-background">
      <nav aria-label="Main" className="wrap flex h-full items-center justify-between">
        <a href="#home" className="text-lg font-extrabold">
          firyal.dev
        </a>

        <div className="flex items-center gap-2 md:gap-8">
          <ul className="hidden gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <AnimatedThemeToggler className="grid size-11 cursor-pointer place-items-center [&_svg]:size-5" />

          <Sheet>
            <SheetTrigger asChild>
              <Button
                ref={menuButton}
                variant="ghost"
                size="icon"
                className="size-11 md:hidden"
                aria-label="Open menu"
              >
                <MenuIcon className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:max-w-sm"
              onCloseAutoFocus={(event) => {
                // A plain focus() would cut off the smooth scroll to the section.
                event.preventDefault();
                menuButton.current?.focus({ preventScroll: true });
              }}
            >
              <SheetHeader>
                <SheetTitle>firyal.dev</SheetTitle>
                <SheetDescription className="sr-only">
                  Sections on this page
                </SheetDescription>
              </SheetHeader>
              <ul className="px-4">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <SheetClose asChild>
                      <a href={item.href} className="display block py-3 text-4xl">
                        {item.label}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
