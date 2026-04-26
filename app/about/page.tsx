import Link from "next/link"
import { ArrowRight, BarChart, Target, Zap, Shield } from "lucide-react"

const values = [
  {
    icon: BarChart,
    title: "Data-Driven Decisions",
    description: "Every recommendation is backed by data. No guessing, no vanity metrics—just what moves the needle for your business.",
  },
  {
    icon: Target,
    title: "ROI Focused",
    description: "I measure success by your bottom line, not impressions. If a campaign isn't profitable, we fix it or cut it.",
  },
  {
    icon: Zap,
    title: "Speed to Results",
    description: "Fast iteration cycles to find winners quickly. I don't wait months to make decisions—I test, learn, and optimize weekly.",
  },
  {
    icon: Shield,
    title: "Transparent Reporting",
    description: "You'll always know exactly where your money goes and what results it generates. No hidden fees, no confusing dashboards.",
  },
]

const experience = [
  { metric: "$400K+", label: "Ad Spend Managed" },
  { metric: "30+", label: "Clients Served" },
  { metric: "3+", label: "Years Experience" },
  { metric: "3", label: "Specialized Verticals" },
]

export default function AboutPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            About Me
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Performance marketer specializing in Meta Ads and Google Ads for SaaS, local businesses, and e-commerce brands.
          </p>
        </div>

        {/* Story */}
        <section className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold">Who I Am</h2>
            <div className="mt-4 space-y-4 text-muted-foreground">
              <p>
                I&apos;m a performance marketer who&apos;s spent 3+ years in the trenches of paid advertising. 
                I&apos;ve managed over $400K+ in ad spend across Meta and Google, working with everything from 
                early-stage startups to established e-commerce brands.
              </p>
              <p>
                Before going independent, I worked at agencies where I learned what works—and what doesn&apos;t. 
                Too many businesses get burned by agencies focused on vanity metrics. My approach is different: 
                I only care about metrics that impact your revenue.
              </p>
              <p>
                I specialize in three verticals because depth beats breadth. When you work with me, you get 
                someone who understands your specific market, not a generalist learning on your dime.
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-muted/30 p-8">
            <h3 className="text-lg font-semibold mb-6">By The Numbers</h3>
            <div className="grid grid-cols-2 gap-6">
              {experience.map((item) => (
                <div key={item.label}>
                  <p className="text-3xl font-bold">{item.metric}</p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Approach */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold">My Approach</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Four principles that guide every campaign I run.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title} className="rounded-lg border border-border p-6">
                <value.icon className="h-8 w-8 text-foreground mb-4" />
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Trust Me */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold">Why Clients Trust Me</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="rounded-lg border border-border p-6">
              <h3 className="text-lg font-semibold">Vertical Expertise</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                I focus on SaaS, local businesses, and e-commerce because I know these markets deeply. 
                I understand your buyers, your competition, and what messaging converts.
              </p>
            </div>
            <div className="rounded-lg border border-border p-6">
              <h3 className="text-lg font-semibold">Proven Track Record</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                30+ clients served with documented results. I can show you case studies with real metrics 
                from businesses similar to yours.
              </p>
            </div>
            <div className="rounded-lg border border-border p-6">
              <h3 className="text-lg font-semibold">Direct Communication</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                You work directly with me, not a junior account manager. When you have questions or need 
                to pivot strategy, you get answers fast.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 rounded-lg border border-border bg-muted/30 p-8 text-center">
          <h2 className="text-2xl font-bold">Let&apos;s Talk About Your Goals</h2>
          <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
            Book a free strategy call to discuss your current campaigns and how I can help you scale profitably.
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
