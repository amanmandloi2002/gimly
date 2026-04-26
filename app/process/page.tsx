import Link from "next/link"
import { ArrowRight } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Market Research",
    description: "Deep dive into your market, competitors, and customers.",
    details: [
      "Analyze competitor ad strategies and positioning",
      "Identify target audience pain points and triggers",
      "Research winning creative angles in your space",
      "Audit current account performance (if applicable)",
      "Define success metrics and KPI targets",
    ],
    duration: "Week 1",
  },
  {
    number: "02",
    title: "Funnel Strategy",
    description: "Map the customer journey and conversion path.",
    details: [
      "Design campaign structure (TOF/MOF/BOF)",
      "Plan audience segmentation strategy",
      "Create offer and messaging framework",
      "Set up tracking and attribution",
      "Define budget allocation across funnel stages",
    ],
    duration: "Week 1-2",
  },
  {
    number: "03",
    title: "Ad Creation",
    description: "Build high-converting ads based on research insights.",
    details: [
      "Write ad copy variations for each audience",
      "Brief creative team or develop ad assets",
      "Build landing page recommendations",
      "Create ad mockups for approval",
      "Set up A/B test variations",
    ],
    duration: "Week 2",
  },
  {
    number: "04",
    title: "Testing",
    description: "Systematic testing to find winning combinations.",
    details: [
      "Launch initial test campaigns",
      "Monitor early performance signals",
      "Test audiences, creatives, and placements",
      "Identify winning elements quickly",
      "Kill underperformers, scale winners",
    ],
    duration: "Week 2-4",
  },
  {
    number: "05",
    title: "Scaling",
    description: "Profitably scale what works while maintaining efficiency.",
    details: [
      "Gradually increase budget on winners",
      "Expand to new audience segments",
      "Introduce creative refresh cycles",
      "Optimize for lower CAC / higher ROAS",
      "Weekly reporting and strategy calls",
    ],
    duration: "Week 4+",
  },
]

export default function ProcessPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My Process
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A proven 5-step framework that takes campaigns from zero to profitable scale.
          </p>
        </div>

        <div className="mt-16 space-y-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-6 top-16 bottom-0 w-px bg-border hidden md:block" />
              )}
              
              <div className="flex flex-col md:flex-row gap-6">
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    {step.number}
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex-1 rounded-lg border border-border p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <h2 className="text-2xl font-bold">{step.title}</h2>
                    <span className="text-sm font-medium px-3 py-1 rounded-full bg-muted text-muted-foreground w-fit">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-6">{step.description}</p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-foreground mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline Summary */}
        <section className="mt-20 rounded-lg border border-border bg-muted/30 p-8">
          <h2 className="text-2xl font-bold">Typical Timeline</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-bold">Week 1-2</p>
              <p className="mt-1 text-muted-foreground">Research, strategy, and setup</p>
            </div>
            <div>
              <p className="text-3xl font-bold">Week 2-4</p>
              <p className="mt-1 text-muted-foreground">Launch and initial testing</p>
            </div>
            <div>
              <p className="text-3xl font-bold">Week 4+</p>
              <p className="mt-1 text-muted-foreground">Optimization and scaling</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Results vary by industry and budget. Most clients see meaningful data within 2-3 weeks and profitability within 4-6 weeks.
          </p>
        </section>

        {/* CTA */}
        <section className="mt-16 text-center">
          <h2 className="text-2xl font-bold">Ready to Get Started?</h2>
          <p className="mt-2 text-muted-foreground">
            Let&apos;s discuss your goals and build a custom roadmap for your campaigns.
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
