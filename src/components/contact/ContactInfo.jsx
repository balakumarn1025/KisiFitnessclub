import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

const items = [
  {
    icon: MapPin,
    label: "Address 1",
    value: siteConfig.contact.address,
    href: `https://www.google.com/maps/search/${encodeURIComponent(siteConfig.contact.address)}`,
  },
  {
    icon: MapPin,
    label: "Address 2",
    value: siteConfig.contact.address2,
    href: `https://www.google.com/maps/search/${encodeURIComponent(siteConfig.contact.address2)}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.contact.phone,
    href: siteConfig.contact.phoneHref,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: Clock,
    label: "Hours",
    value: `${siteConfig.contact.hoursWeekday}\n${siteConfig.contact.hoursSunday}`,
  },
];

export function ContactInfo() {
  return (
    <div className="space-y-4">
      {items.map((item) => {
        const Icon = item.icon;
        const content = (
          <>
            <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
              <Icon className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                {item.label}
              </p>
              <p className="mt-1 whitespace-pre-line text-sm font-medium text-zinc-200">
                {item.value}
              </p>
            </div>
          </>
        );

        return item.href ? (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="flex gap-4 rounded-xl border border-white/10 bg-[#111111] p-4 transition-colors hover:border-brand/50"
          >
            {content}
          </a>
        ) : (
          <div key={item.label} className="flex gap-4 rounded-xl border border-white/10 bg-[#111111] p-4">
            {content}
          </div>
        );
      })}
    </div>
  );
}