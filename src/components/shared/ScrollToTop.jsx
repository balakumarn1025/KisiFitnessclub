import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const titles = {
  "/": "Premium Gym & Fitness Studio",
  "/about": "About Us",
  "/programs": "Training Programs",
  "/trainers": "Our Trainers",
  "/membership": "Membership Plans",
  "/gallery": "Gallery",
  "/contact": "Contact Us",
  "/login": "Sign In",
  "/register": "Join Now",
};

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const subtitle = titles[pathname] ?? "Page Not Found";
    document.title = `${subtitle} | KISIFIT`;
  }, [pathname]);

  return null;
}