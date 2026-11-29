import { useState } from "react";
import { CircleHelp, Images, MapPin, Menu, Users, Workflow, Wind } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { hero, nav } from "@/content/site";

import { BrandMark } from "./BrandMark";

const navIcons = [Wind, Users, Images, Workflow, MapPin, CircleHelp];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-4 px-4 sm:px-7">
        <BrandMark />

        <nav aria-label="Principal" className="hidden items-center gap-1 rounded-full border border-border/80 bg-card/80 p-1.5 shadow-sm lg:flex">
          {nav.map((item, index) => {
            const Icon = navIcons[index] ?? Wind;
            return (
              <a key={item.href} href={item.href} className="group inline-flex items-center gap-2 rounded-full px-3 py-2 text-[13px] font-semibold text-muted-foreground transition-all duration-300 hover:bg-background hover:text-brand hover:shadow-sm">
                <Icon className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild size="sm" className="hidden h-12 rounded-full px-7 text-base font-extrabold shadow-md ring-1 ring-brand/25 transition-all duration-300 hover:scale-[1.04] hover:shadow-lg sm:inline-flex">
            <a href="#contacto">{hero.primaryCta}</a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menú">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-background">
              <SheetTitle className="text-sm font-semibold tracking-[0.08em]">Menú</SheetTitle>
              <nav aria-label="Móvil" className="mt-6 flex flex-col">
                {nav.map((item, index) => {
                  const Icon = navIcons[index] ?? Wind;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 border-b border-border py-3.5 text-base font-medium text-foreground transition-colors hover:text-brand"
                    >
                      <Icon className="size-4 text-brand" />
                      {item.label}
                    </a>
                  );
                })}
              </nav>
              <Button asChild className="mt-6 w-full rounded-full shadow-none">
                <a href="#contacto" onClick={() => setOpen(false)}>
                  {hero.primaryCta}
                </a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
