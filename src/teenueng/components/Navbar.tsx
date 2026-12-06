import * as React from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { productLogo } from "../cms";

export interface NavItem {
  label: string;
  url: string;
  target?: string | null;
  cssClasses?: string | null;
  children?: NavItem[];
}

export interface ProductCard {
  name: string;
  logo?: string;
  description: string;
  href: string;
}

interface NavbarProps {
  items?: NavItem[];
  products?: ProductCard[];
  brand?: string;
  lang?: "en" | "th";
  languageHref?: string;
}

function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.52-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 2.87-.39c.97 0 1.95.13 2.87.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.84 1.18 3.1 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function TeenuengMark({ className }: { className?: string }) {
  return (
    <img
      src="/teenueng-logo.svg"
      alt="Teenueng"
      width={665}
      height={264}
      className={cn("h-12 w-auto", className)}
    />
  );
}

export function Navbar({ items = [], products = [], brand = "Teenueng", lang = "en", languageHref }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [productMenuOpen, setProductMenuOpen] = React.useState(false);
  const isButton = (item: NavItem) => item.cssClasses?.split(/\s+/).includes("button") ?? false;
  const links = items.filter((item) => !isButton(item));
  const buttons = items.filter(isButton);
  const productMenu = links.find((item) => (item.children?.length ?? 0) > 0);
  const regularLinks = links.filter((item) => item !== productMenu);
  const cards = (
    products.length > 0
      ? products
      : (productMenu?.children ?? []).map((item) => ({
          name: item.label,
          logo: productLogo(item.label),
          description: "",
          href: item.url,
        }))
  ).filter((product) => product.name.trim().toLowerCase() !== "pup");
  const primaryButton = buttons[buttons.length - 1];
  const secondaryButtons = buttons.slice(0, -1);

  return (
    <header className="absolute inset-x-0 top-0 z-40 bg-transparent">
      <div className="mx-auto flex h-[76px] w-full max-w-[1240px] items-center gap-6 px-5 md:px-8">
        <a href="/" className="flex shrink-0 items-center" aria-label={`${brand} home`}>
          <TeenuengMark />
        </a>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
          {productMenu && (
            <DropdownMenu open={productMenuOpen} onOpenChange={setProductMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="gap-1.5 px-3 text-[14px] font-medium text-foreground/80 hover:bg-transparent data-[state=open]:bg-accent data-[state=open]:text-accent-foreground"
                >
                  {productMenu.label}
                  <ChevronDown className="size-3.5 opacity-60" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-[520px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-black/10 bg-background p-2 shadow-2xl shadow-black/15"
                sideOffset={12}
              >
                <div className="flex items-center justify-between px-3 pb-2 pt-2">
                  <DropdownMenuLabel className="p-0 text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground">
                    Products
                  </DropdownMenuLabel>
                  <span className="text-[10px] font-medium text-muted-foreground">4 tools</span>
                </div>
                <div className="grid gap-0.5">
                  {cards.map((product) => (
                    <DropdownMenuItem
                      key={product.name}
                      asChild
                      className="p-0 focus:bg-transparent"
                      onSelect={() => setProductMenuOpen(false)}
                    >
                      <a
                        href={product.href}
                        className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-secondary/70"
                      >
                        {product.logo && (
                          <span className="flex h-8 w-[92px] shrink-0 items-center">
                            <img
                              src={product.logo}
                              alt={product.name}
                              className="h-5 w-auto max-w-full object-contain object-left"
                            />
                          </span>
                        )}
                        <span className="min-w-0 flex-1">
                          {!product.logo && (
                            <span className="block text-sm font-semibold leading-tight">{product.name}</span>
                          )}
                          {product.description && (
                            <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-foreground">
                              {product.description}
                            </span>
                          )}
                        </span>
                        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/50 transition-colors group-hover:text-foreground" />
                      </a>
                    </DropdownMenuItem>
                  ))}
                </div>
                <DropdownMenuSeparator className="my-1.5" />
                <DropdownMenuItem asChild onSelect={() => setProductMenuOpen(false)}>
                  <a href="/#work" className="justify-between rounded-xl px-3 py-2.5 text-sm font-medium">
                    Explore all products
                    <ArrowUpRight className="size-4 text-muted-foreground/60" />
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {regularLinks.map((item) => (
            <Button
              key={item.label}
              asChild
              variant="ghost"
              className="px-3 text-[14px] font-medium text-foreground/80"
            >
              <a
                href={item.url}
                target={item.target ?? undefined}
                rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
              >
                {item.label}
              </a>
            </Button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {languageHref && (
            <a
              href={languageHref}
              className="hidden h-9 items-center rounded-lg px-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:inline-flex"
              aria-label={lang === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
            >
              {lang === "th" ? "EN" : "TH"}
            </a>
          )}
          <Button asChild variant="ghost" size="icon" className="hidden size-12 md:inline-flex">
            <a
              href="https://github.com/Teenueng-Studio"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Teenueng Studio on GitHub"
            >
              <GithubMark className="size-8" />
            </a>
          </Button>

          {secondaryButtons.map((item) => (
            <Button key={item.label} asChild variant="outline" className="hidden md:inline-flex">
              <a
                href={item.url}
                target={item.target ?? undefined}
                rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
              >
                {item.label}
              </a>
            </Button>
          ))}

          {primaryButton && (
            <Button asChild className="hidden md:inline-flex">
              <a
                href={primaryButton.url}
                target={primaryButton.target ?? undefined}
                rel={primaryButton.target === "_blank" ? "noopener noreferrer" : undefined}
              >
                {primaryButton.label}
              </a>
            </Button>
          )}

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border/70 bg-background md:hidden">
          <nav className="mx-auto grid max-w-[1240px] gap-1 px-5 py-4" aria-label="Mobile primary">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target={item.target ?? undefined}
                className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
            {cards.length > 0 && (
              <div className="mt-2 grid gap-1 border-t border-border/70 pt-3">
                <p className="px-3 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  Products
                </p>
                {cards.map((product) => (
                  <a
                    key={product.name}
                    href={product.href}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm hover:bg-secondary"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      {product.logo ? (
                        <img src={product.logo} alt={product.name} className="h-3.5 w-auto" />
                      ) : (
                        product.name
                      )}
                    </span>
                    <ArrowUpRight className="size-4 opacity-40" />
                  </a>
                ))}
              </div>
            )}
            {languageHref && (
              <a
                href={languageHref}
                className="mt-3 flex items-center gap-2 border-t border-border/70 px-3 py-2.5 text-sm font-medium hover:bg-secondary"
              >
                {lang === "th" ? "English" : "ภาษาไทย"}
              </a>
            )}
            <a
              href="https://github.com/Teenueng-Studio"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center gap-2 border-t border-border/70 px-3 py-2.5 text-sm font-medium hover:bg-secondary"
            >
              <GithubMark className="size-6" />
              GitHub
            </a>
            <div className="mt-3 grid gap-2 border-t border-border/70 pt-3">
              {buttons.map((item) => (
                <Button key={item.label} asChild variant={item === primaryButton ? "default" : "outline"}>
                  <a href={item.url}>{item.label}</a>
                </Button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
