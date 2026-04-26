import Link from "next/link"
import { ArrowRight, TrendingUp, Target, DollarSign, BarChart3 } from "lucide-react"

const highlights = [
  { metric: "4.2x", label: "Average ROAS", icon: TrendingUp },
  { metric: "$12", label: "Avg. CPL for Local", icon: Target },
  { metric: "40%", label: "Lower CAC", icon: DollarSign },
  { metric: "400K+", label: "Ad Spend Managed", icon: BarChart3 },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
              I help businesses generate high-quality leads and sales using{" "}
              <span className="text-muted-foreground">Meta Ads</span> &{" "}
              <span className="text-muted-foreground">Google Ads</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Performance marketing that focuses on what matters: lowering your CAC, 
              increasing your ROAS, and scaling profitably. No vanity metrics. Just results.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Book a Free Strategy Call
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center rounded-md border border-border px-6 py-3 text-base font-medium transition-colors hover:bg-muted"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Results Highlights */}
      <section className="border-y border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.label} className="text-center">
                <item.icon className="mx-auto h-8 w-8 text-muted-foreground mb-3" />
                <p className="text-3xl font-bold sm:text-4xl">{item.metric}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who I Help */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-center">
            Who I Work With
          </h2>
          <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
            Specialized in three verticals where paid ads drive the highest impact.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-lg border border-border p-6">
              <h3 className="text-xl font-semibold">SaaS Companies</h3>
              <p className="mt-3 text-muted-foreground">
                Demo bookings, trial signups, and MQL generation through Meta Ads. 
                Average 35% reduction in CAC within 90 days.
              </p>
              <p className="mt-4 text-sm font-medium">Meta Ads Specialist</p>
            </div>
            <div className="rounded-lg border border-border p-6">
              <h3 className="text-xl font-semibold">Local Businesses</h3>
              <p className="mt-3 text-muted-foreground">
                Lead generation for clinics, coaching, and service businesses. 
                CPL as low as $8-15 with qualified local leads.
              </p>
              <p className="mt-4 text-sm font-medium">Meta Ads Specialist</p>
            </div>
            <div className="rounded-lg border border-border p-6">
              <h3 className="text-xl font-semibold">E-commerce Brands</h3>
              <p className="mt-3 text-muted-foreground">
                Scaling revenue through Google Shopping, Search, and Performance Max. 
                Consistent 3-5x ROAS across campaigns.
              </p>
              <p className="mt-4 text-sm font-medium">Google Ads Specialist</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Scale Your Ads Profitably?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Let&apos;s discuss your current setup and identify quick wins to improve your ROAS.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Book Your Free Strategy Call
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
