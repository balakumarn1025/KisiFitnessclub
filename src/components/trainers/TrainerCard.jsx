import { Mail, Phone } from "lucide-react";
import { Badge } from "@/components/shared/Badge";

export function TrainerCard({ trainer }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand/50">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={trainer.image}
          alt={trainer.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute left-4 top-4">
          <Badge>{trainer.experience}</Badge>
        </div>
        <div className="absolute inset-x-4 bottom-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand">
            {trainer.role}
          </p>
          <h3 className="mt-1 font-display text-2xl tracking-wide">
            {trainer.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="line-clamp-3 text-sm leading-relaxed text-muted">
          {trainer.bio}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {trainer.specializations.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-border bg-background px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted"
            >
              {spec}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
          <a
            href={`mailto:${trainer.email}`}
            className="grid size-8 place-items-center rounded-md border border-border text-muted transition-colors hover:border-brand hover:text-brand"
            aria-label={`Email ${trainer.name}`}
          >
            <Mail className="size-3.5" />
          </a>
          <a
            href={`tel:${trainer.phone}`}
            className="grid size-8 place-items-center rounded-md border border-border text-muted transition-colors hover:border-brand hover:text-brand"
            aria-label={`Call ${trainer.name}`}
          >
            <Phone className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}