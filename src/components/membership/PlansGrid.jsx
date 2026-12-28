import { Check } from "lucide-react";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { membershipPlans } from "@/config/membershipPlans";

export function PlansGrid() {
  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-brand/40 bg-brand/5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge>Special Offer</Badge>
          <h3 className="mt-3 font-display text-2xl tracking-wide">1 + 1 Membership</h3>
          <p className="mt-1 text-sm text-muted">
            12 months · ₹5,999 per person · ₹12,000 for two
          </p>
        </div>
        <Button href="/contact" size="sm" showArrow>
          Enquire Now
        </Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {membershipPlans.map((plan) => (
          <article
            key={plan.id}
            className={`relative flex flex-col rounded-2xl border bg-surface p-6 ${
              plan.popular ? "border-brand" : "border-border"
            }`}
          >
            {plan.popular && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                Most Popular
              </Badge>
            )}
            <h3 className="font-display text-2xl tracking-wide">{plan.name}</h3>
            <p className="mt-1 text-xs text-muted">{plan.durationLabel}</p>
            <p className="mt-6 font-display text-3xl tracking-tight text-brand">
              {plan.priceDisplay}
            </p>
            <p className="text-xs text-muted">{plan.priceNote}</p>
            <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              href={`/contact?plan=${encodeURIComponent(plan.id)}`}
              variant={plan.popular ? "primary" : "secondary"}
              className="mt-6 w-full"
            >
              Choose Plan
            </Button>
          </article>
        ))}
      </div>
    </div>
  );
}
