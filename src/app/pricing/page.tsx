import { Fragment } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started and exploring the platform.",
    cta: "Get Started",
    ctaVariant: "outline" as const,
    highlighted: false,
    features: [
      "Up to 3 projects",
      "Basic analytics",
      "Community support",
      "1 GB storage",
      "Single user",
    ],
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "Best for professionals and growing teams.",
    cta: "Start Free Trial",
    ctaVariant: "primary" as const,
    highlighted: true,
    badge: "Most Popular",
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "Priority support",
      "100 GB storage",
      "Up to 10 team members",
      "Custom integrations",
      "API access",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with custom requirements.",
    cta: "Contact Sales",
    ctaVariant: "secondary" as const,
    highlighted: false,
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Unlimited team members",
      "Dedicated account manager",
      "Custom SLA",
      "SSO & SAML",
      "Advanced security",
      "On-premise deployment",
    ],
  },
];

const comparisonFeatures = [
  {
    category: "Usage",
    features: [
      { name: "Projects", free: "3", pro: "Unlimited", enterprise: "Unlimited" },
      { name: "Storage", free: "1 GB", pro: "100 GB", enterprise: "Unlimited" },
      { name: "Team members", free: "1", pro: "10", enterprise: "Unlimited" },
      { name: "API requests/month", free: "1,000", pro: "100,000", enterprise: "Unlimited" },
    ],
  },
  {
    category: "Features",
    features: [
      { name: "Analytics", free: "Basic", pro: "Advanced", enterprise: "Advanced" },
      { name: "Custom integrations", free: false, pro: true, enterprise: true },
      { name: "API access", free: false, pro: true, enterprise: true },
      { name: "Custom branding", free: false, pro: true, enterprise: true },
      { name: "SSO & SAML", free: false, pro: false, enterprise: true },
      { name: "Audit logs", free: false, pro: false, enterprise: true },
    ],
  },
  {
    category: "Support",
    features: [
      { name: "Community support", free: true, pro: true, enterprise: true },
      { name: "Email support", free: false, pro: true, enterprise: true },
      { name: "Priority support", free: false, pro: true, enterprise: true },
      { name: "Dedicated account manager", free: false, pro: false, enterprise: true },
      { name: "Custom SLA", free: false, pro: false, enterprise: true },
    ],
  },
];

function CheckIcon() {
  return (
    <svg className="h-5 w-5 shrink-0 text-brand-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="h-5 w-5 shrink-0 text-neutral-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? <CheckIcon /> : <XIcon />;
  }
  return <span className="text-sm text-neutral-700">{value}</span>;
}

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero / Header */}
      <section className="px-4 pt-20 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-600">
            Pricing
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            Simple, transparent pricing
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-500">
            Choose the plan that fits your needs. Start free and scale as you grow.
            No hidden fees, no surprises.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {tiers.map((tier) => (
            <Card key={tier.name} highlighted={tier.highlighted} className="relative flex flex-col">
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-brand-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm">
                    {tier.badge}
                  </span>
                </div>
              )}

              <CardHeader>
                <h3 className="text-lg font-semibold text-neutral-900">{tier.name}</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-bold tracking-tight text-neutral-900">
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className="ml-1 text-base text-neutral-500">{tier.period}</span>
                  )}
                </div>
                <p className="mt-3 text-sm text-neutral-500">{tier.description}</p>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className="text-sm text-neutral-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button variant={tier.ctaVariant} fullWidth>
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-neutral-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              Compare plans in detail
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-500">
              See which plan is right for you with a full feature comparison.
            </p>
          </div>

          <div className="mt-12 overflow-x-auto rounded-xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900">
                    Features
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-neutral-900">
                    Free
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-brand-600">
                    Pro
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-neutral-900">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((group) => (
                  <Fragment key={group.category}>
                    <tr className="border-b border-neutral-200 bg-neutral-50/50">
                      <td
                        colSpan={4}
                        className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-neutral-500"
                      >
                        {group.category}
                      </td>
                    </tr>
                    {group.features.map((feature) => (
                      <tr
                        key={feature.name}
                        className="border-b border-neutral-100 transition-colors hover:bg-neutral-50"
                      >
                        <td className="px-6 py-4 text-sm text-neutral-700">
                          {feature.name}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex justify-center">
                            <CellValue value={feature.free} />
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex justify-center">
                            <CellValue value={feature.pro} />
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex justify-center">
                            <CellValue value={feature.enterprise} />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="mt-4 text-lg text-neutral-500">
            Start building for free today. Upgrade whenever you need more power.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="primary" size="lg">
              Start Free Trial
            </Button>
            <Button variant="outline" size="lg">
              Talk to Sales
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
