/* eslint-disable react-hooks/set-state-in-effect */
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-border/60 bg-background/90 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <Container>
        <nav className="flex h-20 items-center justify-between">
          <Link to="/" className="group flex items-center gap-2">
            <img
              src="/kisifit-logo.png"
              alt="KISIFIT"
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={`relative rounded-md px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                      active ? "text-brand" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-brand" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-4 lg:flex">
            <Button href="/contact" size="sm" showArrow>
              Join Us
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-md border border-border bg-surface lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <Container>
              <ul className="flex flex-col gap-1 py-6">
                {siteConfig.nav.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className={`block rounded-md px-3 py-3 text-base font-medium uppercase tracking-wider transition-colors ${
                          active ? "bg-surface text-brand" : "text-muted hover:bg-surface hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
                <li className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
                  <Button href="/contact" size="md" showArrow>
                    Join Us
                  </Button>
                </li>
              </ul>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}