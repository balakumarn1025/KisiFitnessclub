import { Check, Crown } from "lucide-react";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";

export function PlanCard({ plan, featured = false }) {
  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl border bg-surface p-6 transition-all duration-300 ${
        plan.popular
          ? "border-brand shadow-xl shadow-brand/10"
          : "border-border hover:border-border/80"
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge>
            <Crown className="mr-1 size-3" /> Most Popular
          </Badge>
        </div>
      )}

      <div className="pt-2">
        <h3 className="font-display text-2xl tracking-wide">{plan.name}</h3>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-muted">
          {plan.durationLabel}
        </p>
      </div>

      <div className="mt-5 flex items-baseline gap-1">
        <span className="font-display text-4xl tracking-tight text-brand">
          {plan.priceDisplay}
        </span>
        <span className="text-xs text-muted">{plan.priceNote}</span>
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-muted">
            <Check className="mt-0.5 size-4 shrink-0 text-brand" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <Button
          href={`/register?plan=${plan.id}`}
          size="md"
          variant={plan.popular ? "primary" : "secondary"}
          className="w-full"
          showArrow
        >
          Join Now
        </Button>
      </div>

      {featured && (
        <p className="mt-3 text-center text-[10px] text-muted">
          Cancel anytime · No hidden fees
        </p>
      )}
    </div>
  );
}