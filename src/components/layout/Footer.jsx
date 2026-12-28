import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { Container } from "@/components/shared/Container";
import { siteConfig } from "@/config/site";

const socials = [
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/kisi_fitness/",
  },
  { icon: FaFacebookF, label: "Facebook", href: "#" },
  { icon: FaXTwitter, label: "X", href: "#" },
  { icon: FaYoutube, label: "YouTube", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-secondary">
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-4 lg:py-20">
          <div>
            <Link to="/" className="inline-flex items-center">
              <img
                src="/kisifit-logo.png"
                alt="KISIFIT"
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="grid size-9 place-items-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-brand hover:text-brand"
                  aria-label={label}
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl tracking-wider">Explore</h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-muted transition-colors hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl tracking-wider">Programs</h3>
            <ul className="mt-4 space-y-3">
              {[
                "Weight Training",
                "Strength Training",
                "Personal Training",
                "Cardio Training",
                "CrossFit",
                "Muscle Building",
              ].map((p) => (
                <li key={p}>
                  <Link
                    to="/programs"
                    className="text-sm text-muted transition-colors hover:text-brand"
                  >
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl tracking-wider">Contact</h3>
            <ul className="mt-4 space-y-4 text-sm text-muted">
              <li className="flex gap-3">
                <MapPin className="size-4 shrink-0 text-brand" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="size-4 shrink-0 text-brand" />
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-brand">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="size-4 shrink-0 text-brand" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-brand"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} KISIFIT. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-brand">Privacy</Link>
            <Link to="/terms" className="hover:text-brand">Terms</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}