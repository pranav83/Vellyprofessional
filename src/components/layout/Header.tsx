"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown, MessageCircle } from "lucide-react";
import { NAV_ITEMS, type NavItem } from "@/constants/navigation";
import { COMPANY } from "@/constants/company";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-[#2d1b6b] text-white text-xs md:text-sm py-2 px-4 text-center">
        <span className="opacity-90">
          Opening Hours : Monday to Friday - 9am to 5:30pm.{" "}
          <a
            href={COMPANY.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2 hover:opacity-100"
          >
            Chat on WhatsApp
          </a>
        </span>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100"
            : "bg-white border-b border-gray-100"
        )}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center group"
              aria-label={`${COMPANY.name} - Home`}
            >
              <Image
                src="/images/logo.png"
                alt={COMPANY.brand.logoAlt}
                width={160}
                height={52}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav
              ref={dropdownRef}
              className="hidden lg:flex items-center gap-1"
              role="navigation"
              aria-label="Main navigation"
            >
              {NAV_ITEMS.map((item) => (
                <NavItemComponent
                  key={item.href}
                  item={item}
                  isActive={isActive(item.href)}
                  openDropdown={openDropdown}
                  setOpenDropdown={setOpenDropdown}
                />
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${COMPANY.contact.phone}`}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#2d1b6b] transition-colors font-medium"
                aria-label={`Call us: ${COMPANY.contact.phoneFormatted}`}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="hidden xl:inline">{COMPANY.contact.phone}</span>
              </a>
              <Button href="/contact" size="md" variant="primary">
                Free Consultation
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-[#2d1b6b] hover:bg-gray-50 transition-colors"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={cn(
            "lg:hidden fixed inset-0 top-[calc(2rem+64px)] bg-white z-40 overflow-y-auto transition-all duration-300",
            mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          )}
          aria-hidden={!mobileOpen}
        >
          <div className="px-4 py-6 space-y-1 max-w-sm mx-auto">
            {NAV_ITEMS.map((item) => (
              <MobileNavItem key={item.href} item={item} isActive={isActive(item.href)} />
            ))}
            <div className="pt-6 space-y-3 border-t border-gray-100">
              <a
                href={`tel:${COMPANY.contact.phone}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 text-gray-700 font-medium"
              >
                <Phone className="w-5 h-5 text-[#2d1b6b]" aria-hidden="true" />
                {COMPANY.contact.phone}
              </a>
              <a
                href={COMPANY.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-green-50 text-green-700 font-medium"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <Button href="/contact" fullWidth size="lg" variant="primary">
                Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

function NavItemComponent({
  item,
  isActive,
  openDropdown,
  setOpenDropdown,
}: {
  item: NavItem;
  isActive: boolean;
  openDropdown: string | null;
  setOpenDropdown: (v: string | null) => void;
}) {
  const hasChildren = item.children && item.children.length > 0;
  const isOpen = openDropdown === item.href;

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className={cn(
          "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
          isActive
            ? "text-[#2d1b6b] bg-blue-50 font-semibold"
            : "text-gray-600 hover:text-[#2d1b6b] hover:bg-gray-50"
        )}
        aria-current={isActive ? "page" : undefined}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpenDropdown(isOpen ? null : item.href)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpenDropdown(null);
        }}
        className={cn(
          "flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
          isActive
            ? "text-[#2d1b6b] bg-blue-50 font-semibold"
            : "text-gray-600 hover:text-[#2d1b6b] hover:bg-gray-50"
        )}
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        {item.label}
        <ChevronDown
          className={cn("w-4 h-4 transition-transform duration-200", isOpen && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 z-50"
          role="menu"
          aria-label={`${item.label} submenu`}
        >
          {item.children!.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              role="menuitem"
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors group"
            >
              <div className="w-2 h-2 rounded-full bg-[#d91e8c] mt-2 shrink-0 group-hover:bg-[#2d1b6b] transition-colors" />
              <div>
                <div className="font-semibold text-sm text-gray-800 group-hover:text-[#2d1b6b]">
                  {child.label}
                </div>
                {child.description && (
                  <div className="text-xs text-gray-500 mt-0.5">{child.description}</div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileNavItem({ item, isActive }: { item: NavItem; isActive: boolean }) {
  const [open, setOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className={cn(
          "block px-4 py-3 rounded-xl text-base font-medium transition-colors",
          isActive
            ? "text-[#2d1b6b] bg-blue-50 font-semibold"
            : "text-gray-700 hover:bg-gray-50"
        )}
        aria-current={isActive ? "page" : undefined}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors",
          isActive ? "text-[#2d1b6b] bg-blue-50" : "text-gray-700 hover:bg-gray-50"
        )}
        aria-expanded={open}
      >
        {item.label}
        <ChevronDown
          className={cn("w-4 h-4 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="pl-4 mt-1 space-y-1">
          {item.children!.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              className="block px-4 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-blue-50 hover:text-[#2d1b6b] transition-colors"
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
