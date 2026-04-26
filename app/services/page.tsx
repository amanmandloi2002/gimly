import Link from "next/link"
import { ArrowRight, Target, Search, LayoutGrid, Sparkles, RefreshCcw } from "lucide-react"

const services = [
  {
    icon: Target,
    title: "Meta Ads Management",
    description: "Full-funnel Meta advertising for SaaS and local businesses. From cold traffic acquisition to retargeting, I build campaigns that convert.",
    features: [
      "Campaign structure optimization",
      "Lookalike & custom audience building",
      "Creative strategy & testing",
      "Conversion API setup",
      "Daily monitoring & optimization",
    ],
    platforms: ["Facebook", "Instagram", "Messenger", "Audience Network"],
  },
  {
    icon: Search,
    title: "Google Search Ads",
    description: "Capture high-intent buyers actively searching for your solution. Keyword research, ad copy, and bidding strategies that maximize ROI.",
    features: [
      "Keyword research & mapping",
      "Ad copy A/B testing",
      "Quality Score optimization",
      "Negative keyword management",
      "Smart Bidding implementation",
    ],
    platforms: ["Google Search", "Search Partners"],
  },
  {
    icon: LayoutGrid,
    title: "Google Shopping & Performance Max",
    description: "E-commerce advertising that drives profitable sales. Product feed optimization and Smart Shopping campaigns built for scale.",
    features: [
      "Product feed optimization",
      "Shopping campaign structure",
      "Performance Max setup",
      "Asset group strategy",
      "ROAS-based bidding",
    ],
    platforms: ["Google Shopping", "Performance Max", "YouTube", "Display"],
  },
  {
    icon: Sparkles,
    title: "Creative Testing",
    description: "Data-driven creative iteration to find your winning ads. I test hooks, formats, and messaging systematically to improve performance.",
    features: [
      "Hook testing framework",
      "Format variation testing",
      "Copy angle iteration",
      "Creative fatigue monitoring",
      "Performance-based scaling",
    ],
    platforms: ["Static images", "Video ads", "Carousels", "UGC"],
  },
  {
    icon: RefreshCcw,
    title: "Retargeting Systems",
    description: "Convert warm audiences into customers. Multi-touch retargeting sequences that nurture prospects through your funnel.",
    features: [
      "Pixel & CAPI setup",
      "Audience segmentation",
      "Sequential messaging",
      "Cross-platform retargeting",
      "Frequency cap optimization",
    ],
    platforms: ["Meta", "Google Display", "YouTube"],
  },
]

export default function ServicesPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Services
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Specialized paid advertising services designed to lower your CAC and increase your ROAS.
          </p>
        </div>

        <div className="mt-16 grid gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-lg border border-border p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    <service.icon className="h-6 w-6 text-foreground" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold">{service.title}</h2>
                  <p className="mt-2 text-muted-foreground">{service.description}</p>
                  
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className="text-sm font-semibold mb-3">What&apos;s Included</h3>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-3">Platforms</h3>
                      <div className="flex flex-wrap gap-2">
                        {service.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Note */}
        <section className="mt-16 rounded-lg border border-border bg-muted/30 p-8">
          <h2 className="text-2xl font-bold">How Pricing Works</h2>
          <p className="mt-3 text-muted-foreground max-w-3xl">
            I offer flexible engagement models based on your needs: monthly retainers for ongoing management, 
            project-based pricing for specific campaigns, or performance-based arrangements for established accounts. 
            Minimum ad spend requirements apply to ensure we can generate meaningful results.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Discuss Your Project
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  )
}
