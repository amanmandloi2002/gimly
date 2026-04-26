import Link from "next/link"
import { ArrowRight } from "lucide-react"

const saasStudies = [
  {
    title: "B2B SaaS Tool",
    platform: "Meta Ads",
    problem: "High CAC ($180+) and inconsistent demo bookings. Previous agency focused on impressions, not conversions.",
    strategy: "Rebuilt campaign structure with lookalike audiences from closed-won customers. Implemented value-based bidding and creative testing framework with 12 ad variations.",
    results: [
      { label: "CAC Reduction", value: "42%" },
      { label: "Demo Bookings", value: "+156%" },
      { label: "CPL", value: "$28" },
      { label: "CTR", value: "2.4%" },
    ],
  },
  {
    title: "AI SaaS Tool",
    platform: "Meta Ads",
    problem: "Struggling to reach decision-makers. Low engagement rates and poor lead quality from generic targeting.",
    strategy: "Developed ICP-specific messaging for different buyer personas. Used engagement audiences from educational content to build high-intent remarketing pools.",
    results: [
      { label: "MQL Rate", value: "+89%" },
      { label: "CPC", value: "$1.12" },
      { label: "Conversion Rate", value: "4.8%" },
      { label: "Pipeline Value", value: "$85K" },
    ],
  },
  {
    title: "Mobile App SaaS",
    platform: "Meta Ads",
    problem: "Trial-to-paid conversion was 8%. Ad spend wasn&apos;t translating to revenue.",
    strategy: "Shifted focus from trial volume to trial quality. Implemented event-based optimization for users who completed onboarding, not just signups.",
    results: [
      { label: "Trial-to-Paid", value: "19%" },
      { label: "ROAS", value: "3.8x" },
      { label: "CAC", value: "$45" },
      { label: "Monthly Signups", value: "850+" },
    ],
  },
]

const localStudies = [
  {
    title: "Medical Clinic",
    platform: "Meta Ads",
    problem: "Relying on word-of-mouth only. No predictable patient acquisition system.",
    strategy: "Built geo-targeted campaigns within 15-mile radius. Used patient testimonials as social proof and implemented lead form ads with instant booking integration.",
    results: [
      { label: "CPL", value: "$12" },
      { label: "New Patients/Month", value: "45+" },
      { label: "Show Rate", value: "78%" },
      { label: "CTR", value: "3.1%" },
    ],
  },
  {
    title: "Business Coaching",
    platform: "Meta Ads",
    problem: "High-ticket service ($5K+) with long sales cycle. Previous campaigns generated tire-kickers, not qualified prospects.",
    strategy: "Multi-step funnel: awareness content to warm audience, then direct response to webinar registration. Pre-qualification questions in lead forms.",
    results: [
      { label: "Cost Per Qualified Lead", value: "$42" },
      { label: "Booked Calls", value: "28/month" },
      { label: "Close Rate", value: "22%" },
      { label: "Revenue Generated", value: "$45K" },
    ],
  },
]

const ecomStudies = [
  {
    title: "Fashion Brand",
    platform: "Google Shopping Ads",
    problem: "Low ROAS (1.2x) from Shopping campaigns. Feed not optimized, losing to competitors on search results.",
    strategy: "Complete feed optimization: improved titles, added GTINs, restructured product categories. Implemented Smart Bidding with target ROAS after gathering conversion data.",
    results: [
      { label: "ROAS", value: "4.6x" },
      { label: "Revenue Growth", value: "+210%" },
      { label: "CPC", value: "$0.42" },
      { label: "Conversion Rate", value: "3.2%" },
    ],
  },
  {
    title: "D2C Brand",
    platform: "Google Search Ads",
    problem: "Wasting budget on broad keywords. Competitor brands stealing conversions.",
    strategy: "Rebuilt keyword strategy with commercial intent focus. Implemented SKAG structure for top performers and competitor conquest campaigns with strong USP messaging.",
    results: [
      { label: "ROAS", value: "5.2x" },
      { label: "CPC Reduction", value: "35%" },
      { label: "CTR", value: "4.8%" },
      { label: "Monthly Revenue", value: "$28K" },
    ],
  },
  {
    title: "Niche Store",
    platform: "Performance Max",
    problem: "Manual campaigns couldn&apos;t scale. Limited resources for creative production across all placements.",
    strategy: "Launched Performance Max with strong asset groups. Fed algorithm with high-value customer data for audience signals. Weekly optimization based on placement insights.",
    results: [
      { label: "ROAS", value: "3.9x" },
      { label: "Conversions", value: "+180%" },
      { label: "Cost Per Conversion", value: "$18" },
      { label: "New Customers", value: "380+" },
    ],
  },
]

function CaseStudyCard({ study }: { study: typeof saasStudies[0] }) {
  return (
    <div className="rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold">{study.title}</h3>
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-muted text-muted-foreground">
          {study.platform}
        </span>
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Problem</p>
          <p className="mt-1 text-sm">{study.problem}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Strategy</p>
          <p className="mt-1 text-sm">{study.strategy}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">Results</p>
          <div className="grid grid-cols-2 gap-3">
            {study.results.map((result) => (
              <div key={result.label} className="bg-muted/50 rounded-md p-3">
                <p className="text-lg font-bold">{result.value}</p>
                <p className="text-xs text-muted-foreground">{result.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CaseStudiesPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Case Studies
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Real results from real campaigns. Every metric is from actual client work.
          </p>
        </div>

        {/* SaaS Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-2">SaaS Growth Campaigns</h2>
          <p className="text-muted-foreground mb-8">Meta Ads for demo bookings, trials, and MQL generation.</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {saasStudies.map((study) => (
              <CaseStudyCard key={study.title} study={study} />
            ))}
          </div>
        </section>

        {/* Local Section */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold mb-2">Local Lead Generation</h2>
          <p className="text-muted-foreground mb-8">Meta Ads for clinics, coaching, and local service businesses.</p>
          <div className="grid gap-6 md:grid-cols-2">
            {localStudies.map((study) => (
              <CaseStudyCard key={study.title} study={study} />
            ))}
          </div>
        </section>

        {/* E-commerce Section */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold mb-2">E-commerce Scaling</h2>
          <p className="text-muted-foreground mb-8">Google Ads for Shopping, Search, and Performance Max campaigns.</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ecomStudies.map((study) => (
              <CaseStudyCard key={study.title} study={study} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 rounded-lg border border-border bg-muted/30 p-8 text-center">
          <h2 className="text-2xl font-bold">Want Results Like These?</h2>
          <p className="mt-2 text-muted-foreground">
            Let&apos;s analyze your current campaigns and identify opportunities.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Book Your Strategy Call
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  )
}
