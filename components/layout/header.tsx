"use client";

import * as React from "react";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { siteConfig, NavItem, NavSection } from "@/lib/config";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Phone,
  Mail,
  Globe,
  Search,
} from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// List Item Component for Navigation Menu
const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & {
    icon?: React.ReactNode;
    external?: boolean;
  }
>(({ className, title, children, icon, external, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={cn(
            "block select-none rounded-md px-2 py-1.5 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground group",
            className,
          )}
          {...props}
        >
          <div className="flex items-center gap-2">
            {icon && (
              <span className="flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors">
                {icon}
              </span>
            )}
            <div className="flex-1 min-w-0 overflow-hidden">
              <div className="text-sm font-medium leading-tight flex items-center gap-1 truncate">
                <span className="truncate">{title}</span>
                {external && (
                  <ArrowRight className="size-3 opacity-50 flex-shrink-0" />
                )}
              </div>
              {children && (
                <p className="truncate text-xs leading-snug text-muted-foreground mt-0.5">
                  {children}
                </p>
              )}
            </div>
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

// Language options
const languages = [
  { code: "vi", name: "Tiếng Việt", flag: "fi-vn" },
  { code: "en", name: "English", flag: "fi-gb" },
] as const;

type LanguageCode = (typeof languages)[number]["code"];

// Language Switcher Component
function LanguageSwitcher() {
  const [currentLang, setCurrentLang] = useState<LanguageCode>("vi");

  const currentLanguage =
    languages.find((lang) => lang.code === currentLang) || languages[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2 px-2">
          <span
            className={`fi ${currentLanguage.flag} rounded-sm`}
            style={{ width: "20px", height: "15px" }}
          />
          <ChevronDown className="size-3" />
          <span className="sr-only">Chọn ngôn ngữ</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            className="cursor-pointer gap-3"
            onClick={() => setCurrentLang(lang.code)}
          >
            <span
              className={`fi ${lang.flag} rounded-sm`}
              style={{ width: "24px", height: "18px" }}
            />
            {lang.name}
            {currentLang === lang.code && (
              <span className="ml-auto text-primary">✓</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Top Bar Component with Framer Motion
function TopBar({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="px-10 bg-primary text-primary-foreground text-xs overflow-hidden"
        >
          <div className="container mx-auto py-3 flex items-center justify-between px-6">
            {/* Contact Info */}
            <div className="hidden md:flex items-center gap-6">
              <a
                href={`tel:${siteConfig.topBar.contact.phone}`}
                className="flex items-center gap-1.5 hover:text-primary-foreground/80 transition-colors"
              >
                <Phone className="size-3.5" />
                <span>{siteConfig.topBar.contact.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.topBar.contact.email}`}
                className="flex items-center gap-1.5 hover:text-primary-foreground/80 transition-colors"
              >
                <Mail className="size-3.5" />
                <span>{siteConfig.topBar.contact.email}</span>
              </a>
            </div>

            {/* Links */}
            <div className="flex items-center gap-3 ml-auto">
              {siteConfig.topBar.links.map((link, index) => (
                <React.Fragment key={link.label}>
                  {index > 0 && (
                    <span className="text-primary-foreground/40">|</span>
                  )}
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-1.5 hover:text-primary-foreground/80 transition-colors"
                  >
                    {link.label === "English" && <Globe className="size-3.5" />}
                    {link.label}
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Navigation Content Component - FULL WIDTH for all dropdowns
function NavContent({ item }: { item: NavItem }) {
  const hasSections = item.content.sections && item.content.sections.length > 0;
  const hasMain = item.content.main;
  const hasItems = item.content.items && item.content.items.length > 0;
  const sectionCount = item.content.sections?.length || 0;

  // Determine number of columns based on content
  const getGridCols = () => {
    if (hasSections) {
      if (hasMain) return sectionCount; // sections only, main is separate
      return sectionCount;
    }
    return 1;
  };

  const gridCols = getGridCols();

  return (
    <div className="p-8 w-screen min-h-[400px]">
      <div className="max-w-7xl mx-auto h-full">
        <div className={cn("flex gap-8", hasMain ? "flex-row" : "")}>
          {/* Main featured card */}
          {hasMain && (
            <div className="flex-shrink-0 w-[200px]">
              <NavigationMenuLink asChild>
                <a
                  className="flex h-full min-h-[220px] w-full select-none flex-col justify-end rounded-xl bg-gradient-to-b from-primary/10 to-primary/5 p-4 no-underline outline-none focus:shadow-md hover:from-primary/15 hover:to-primary/10 transition-all border border-border/50"
                  href={item.content.main!.href}
                >
                  <div className="mb-2">{item.content.main!.icon}</div>
                  <div className="mb-1 text-base font-semibold leading-tight">
                    {item.content.main!.title}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {item.content.main!.description}
                  </p>
                </a>
              </NavigationMenuLink>
            </div>
          )}

          {/* Sections grid - FULL WIDTH */}
          {hasSections && (
            <div
              className="flex-1 grid gap-8"
              style={{
                gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
              }}
            >
              {item.content.sections!.map((section, idx) => (
                <div key={idx} className="space-y-3">
                  {section.title && (
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-2 border-b border-border/50 pb-2">
                      {section.title}
                    </h4>
                  )}
                  <ul className="space-y-1">
                    {section.items.map((subItem) => (
                      <ListItem
                        key={subItem.title}
                        href={subItem.href}
                        title={subItem.title}
                        icon={subItem.icon}
                        external={subItem.external}
                      >
                        {subItem.description}
                      </ListItem>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Simple items list (no sections) - still full width */}
          {!hasSections && hasItems && (
            <div className="flex-1 grid grid-cols-4 gap-8">
              <ul className="space-y-1">
                {item.content.items!.map((subItem) => (
                  <ListItem
                    key={subItem.title}
                    href={subItem.href}
                    title={subItem.title}
                    icon={subItem.icon}
                    external={subItem.external}
                  >
                    {subItem.description}
                  </ListItem>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Desktop Navigation - Split into left and right
function DesktopNavLeft() {
  const leftItems = siteConfig.header.slice(0, 4); // First 4 items on left

  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList className="gap-0">
        {leftItems.map((item) => (
          <NavigationMenuItem key={item.trigger}>
            <NavigationMenuTrigger className="h-10 px-4 text-sm font-medium bg-transparent hover:bg-accent/50 data-[state=open]:bg-accent/50">
              {item.trigger}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavContent item={item} />
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function DesktopNavRight() {
  const rightItems = siteConfig.header.slice(4); // Remaining items on right

  return (
    <NavigationMenu className="hidden lg:flex justify-start">
      <NavigationMenuList className="gap-0">
        {rightItems.map((item) => (
          <NavigationMenuItem key={item.trigger}>
            {item.trigger === "Tin tức" ? (
              // Tin tức - direct link without dropdown
              <Link
                href={item.href || "/tin-tuc"}
                className="h-10 px-4 text-sm font-medium bg-transparent hover:bg-accent/50 inline-flex items-center justify-center rounded-2xl transition-colors"
              >
                {item.trigger}
              </Link>
            ) : (
              <>
                <NavigationMenuTrigger className="h-10 px-4 text-sm font-medium bg-transparent hover:bg-accent/50 data-[state=open]:bg-accent/50">
                  {item.trigger}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavContent item={item} />
                </NavigationMenuContent>
              </>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

// Mobile Navigation
function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = useCallback(() => setIsOpen(false), []);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="size-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-full sm:max-w-full flex flex-col"
      >
        <SheetTitle>
          <VisuallyHidden>Menu điều hướng</VisuallyHidden>
        </SheetTitle>
        <SheetDescription>
          <VisuallyHidden>Menu điều hướng chính</VisuallyHidden>
        </SheetDescription>

        <SheetHeader className="px-6 text-left">
          {/* Rectangle logo */}
          <div className="mb-4 flex justify-center items-center w-full">
            <Link href="/" className="flex items-center" onClick={handleClose}>
              <Image
                src="/logo/rectangle-logo.png"
                alt="HCM-UTE Logo"
                width={160}
                height={48}
                className="h-12 w-auto object-contain"
                priority
              />
            </Link>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-2 py-3 border-y border-border/50 text-sm">
            <a
              href={`tel:${siteConfig.topBar.contact.phone}`}
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="size-4" />
              {siteConfig.topBar.contact.phone}
            </a>
            <a
              href={`mailto:${siteConfig.topBar.contact.email}`}
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="size-4" />
              {siteConfig.topBar.contact.email}
            </a>
          </div>
        </SheetHeader>

        {/* Navigation Items - Scrollable */}
        <nav className="flex-1 overflow-y-auto px-6">
          <ul className="space-y-1">
            {siteConfig.header.map((item) => (
              <li key={item.trigger}>
                {item.href ? (
                  // Direct link item (like Tin tức)
                  <Link
                    href={item.href}
                    className="flex w-full items-center py-3 text-base font-medium hover:text-primary transition-colors"
                    onClick={handleClose}
                  >
                    {item.trigger}
                  </Link>
                ) : (
                  // Collapsible item with submenu
                  <Collapsible className="group/collapsible">
                    <CollapsibleTrigger className="flex w-full items-center justify-between py-3 text-base font-medium hover:text-primary transition-colors">
                      {item.trigger}
                      <ChevronDown className="size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="space-y-2 pb-2">
                      {/* Main featured link */}
                      {item.content?.main && (
                        <Link
                          href={item.content.main.href}
                          className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors"
                          onClick={handleClose}
                        >
                          <span className="text-primary">
                            {item.content.main.icon}
                          </span>
                          <div>
                            <div className="font-medium text-sm">
                              {item.content.main.title}
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-1">
                              {item.content.main.description}
                            </p>
                          </div>
                        </Link>
                      )}

                      {/* Sections (Stripe style) */}
                      {item.content?.sections &&
                        item.content.sections.map((section, sectionIdx) => (
                          <div key={sectionIdx} className="space-y-1">
                            {section.title && (
                              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 pt-2 pb-1">
                                {section.title}
                              </div>
                            )}
                            {section.items.map((subItem) => (
                              <Link
                                key={subItem.title}
                                href={subItem.href}
                                target={subItem.external ? "_blank" : undefined}
                                rel={
                                  subItem.external
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                className="flex items-center gap-3 pl-4 py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                                onClick={handleClose}
                              >
                                {subItem.icon && <span>{subItem.icon}</span>}
                                {subItem.title}
                                {subItem.external && (
                                  <ArrowRight className="size-3 opacity-50" />
                                )}
                              </Link>
                            ))}
                          </div>
                        ))}

                      {/* Simple items (no sections) */}
                      {item.content?.items &&
                        item.content.items.map((subItem) => (
                          <Link
                            key={subItem.title}
                            href={subItem.href}
                            target={subItem.external ? "_blank" : undefined}
                            rel={
                              subItem.external
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="flex items-center gap-3 pl-4 py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                            onClick={handleClose}
                          >
                            {subItem.icon && <span>{subItem.icon}</span>}
                            {subItem.title}
                            {subItem.external && (
                              <ArrowRight className="size-3 opacity-50" />
                            )}
                          </Link>
                        ))}
                    </CollapsibleContent>
                  </Collapsible>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <SheetFooter className="px-6 pb-6 mt-auto border-t pt-4">
          <Button
            className="w-full rounded-full"
          >
            Đăng nhập
            <ArrowRight className="ml-2 size-4" />
          </Button>
          <div className="flex gap-2 mt-2">
            {siteConfig.topBar.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex-1 text-center py-2.5 text-sm text-muted-foreground hover:text-foreground border rounded-lg transition-colors"
              >
                {link.label === "English" && (
                  <Globe className="size-3.5 inline mr-1" />
                )}
                {link.label}
              </a>
            ))}
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

// Main Header Component
export default function Header() {
  const loginHandle = () => {
    import('@/features/auth/pkce.service').then(({ pkceService }) => {
      pkceService.initiateLogin();
    });
  };
  const [showTopBar, setShowTopBar] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show/hide top bar (blue bar) based on scroll position
      setShowTopBar(currentScrollY < 50);

      // Add blur background to white navbar when scrolled
      setIsScrolled(currentScrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update CSS variable for header height
  useEffect(() => {
    if (!headerRef.current) return;

    const updateHeight = () => {
      if (headerRef.current) {
        document.documentElement.style.setProperty(
          "--header-height",
          `${headerRef.current.offsetHeight}px`,
        );
      }
    };

    const observer = new ResizeObserver(updateHeight);
    observer.observe(headerRef.current);
    updateHeight();

    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 bg-background/95 backdrop-blur-md",
        isScrolled && "shadow-sm",
      )}
    >
      {/* Top Bar - Blue bar that hides on scroll */}
      <TopBar visible={showTopBar} />

      {/* Main Navigation - BIDV Style: Left Nav | Logo | Right Nav */}
      <div className="border-b">
        <div className="w-full px-4 lg:px-8">
          <div className="flex h-16 lg:h-18 items-center">
            {/* Mobile Menu - Left */}
            <div className="lg:hidden">
              <MobileNav />
            </div>

            {/* Mobile Logo - Rectangle */}
            <Link
              href="/"
              className="lg:hidden flex-1 flex justify-center group"
            >
              <Image
                src="/logo/rectangle-logo.png"
                alt="HCM-UTE Logo"
                width={150}
                height={40}
                className="h-10 w-auto group-hover:scale-105 transition-all duration-300 object-contain"
                priority
              />
            </Link>

            {/* Desktop Left Navigation */}
            <div className="hidden lg:flex flex-1 justify-end">
              <DesktopNavLeft />
            </div>

            {/* Logo - Center (Desktop only) */}
            <Link
              href="/"
              className="hidden lg:block flex-shrink-0 mx-6 lg:mx-8 group relative"
            >
              <Image
                src="/logo/square-logo.png"
                alt="HCM-UTE Logo"
                width={80}
                height={80}
                className="h-12 lg:h-14 w-auto group-hover:scale-110 transition-all duration-500 object-contain"
                priority
              />
            </Link>

            {/* Desktop Right Navigation */}
            <div className="hidden lg:flex flex-1 justify-start items-center">
              <DesktopNavRight />
              {/* Language, Search & Login */}
              <div className="flex items-center gap-2 ml-4">
                {/* Language Dropdown */}
                <LanguageSwitcher />
                <Button variant="ghost" size="icon">
                  <Search className="size-4" />
                  <span className="sr-only">Tìm kiếm</span>
                </Button>
                <Button
                  className="rounded-full"
                  onClick={() => {
                    loginHandle();
                  }}
                >
                  Đăng nhập
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </div>
            </div>

            {/* Mobile Search - Right */}
            <div className="lg:hidden ml-auto">
              <Button variant="ghost" size="icon">
                <Search className="size-4" />
                <span className="sr-only">Tìm kiếm</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
