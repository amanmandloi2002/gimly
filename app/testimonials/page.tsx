import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Quote } from "lucide-react"

const testimonials = [
  {
    quote: "We were burning $15K/month on Meta Ads with nothing to show for it. Within 6 weeks of working together, we dropped our CAC from $180 to $95 and tripled our demo bookings. The ROI on his fees paid for itself in the first month.",
    name: "Michael Chen",
    role: "CEO",
    company: "B2B SaaS Company",
    industry: "SaaS",
    results: "CAC reduced 47%, Demo bookings +200%",
    images: [
      "/testimonials/michael-chen.jpg",
      "/testimonials/michael-chen.jpg",
      "/testimonials/michael-chen.jpg",
      "/testimonials/michael-chen.jpg",
    ],
  },
  {
    quote: "As a clinic owner, I was skeptical about Facebook ads. Previous agencies just generated garbage leads. The targeting strategy here was completely different—we're now getting 40+ qualified patient inquiries per month at $12 CPL. Best marketing investment I've made.",
    name: "Dr. Sarah Mitchell",
    role: "Owner",
    company: "Medical Practice",
    industry: "Local Business",
    results: "40+ leads/month, $12 CPL",
    images: [
      "/testimonials/sarah-mitchell.jpg",
      "/testimonials/sarah-mitchell.jpg",
      "/testimonials/sarah-mitchell.jpg",
      "/testimonials/sarah-mitchell.jpg",
    ],
  },
  {
    quote: "Our Google Shopping campaigns were stuck at 1.2x ROAS for over a year. After the feed optimization and campaign restructure, we hit 4.6x ROAS within two months. Revenue is up 210% and we're finally scaling profitably.",
    name: "James Rodriguez",
    role: "Founder",
    company: "Fashion E-commerce Brand",
    industry: "E-commerce",
    results: "ROAS increased to 4.6x, Revenue +210%",
    images: [
      "/testimonials/james-rodriguez.jpg",
      "/testimonials/james-rodriguez.jpg",
      "/testimonials/james-rodriguez.jpg",
      "/testimonials/james-rodriguez.jpg",
    ],
  },
  {
    quote: "What I appreciate most is the transparency. I always know exactly what's happening with my campaigns, why decisions are being made, and what results we're getting. No fluff, no excuses—just clear communication and results.",
    name: "Amanda Foster",
    role: "Marketing Director",
    company: "D2C Brand",
    industry: "E-commerce",
    results: "5.2x ROAS, $95K monthly revenue",
    images: [
      "/testimonials/amanda-foster.jpg",
      "/testimonials/amanda-foster.jpg",
      "/testimonials/amanda-foster.jpg",
      "/testimonials/amanda-foster.jpg",
    ],
  },
]

const metrics = [
  { value: "30+", label: "Clients Served" },
  { value: "4.2x", label: "Average ROAS" },
  { value: "35%", label: "Avg. CAC Reduction" },
  { value: "94%", label: "Client Retention" },
]

export default function TestimonialsPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Client Testimonials
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Real feedback from real clients. These are the results that matter.
          </p>
        </div>

        {/* Stats */}
        <section className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-border p-6 text-center">
              <p className="text-3xl font-bold">{metric.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </section>

        {/* Testimonials Grid */}
        <section className="mt-16 grid gap-8 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-lg border border-border p-6 md:p-8"
            >
              {/* Images Grid */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                {testimonial.images.map((image, index) => (
                  <div key={index} className="aspect-square relative rounded-lg overflow-hidden">
                    <Image
                      src={image}
                      alt={`${testimonial.name} - image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <Quote className="h-8 w-8 text-muted-foreground/30 mb-4" />
              <blockquote className="text-foreground leading-relaxed">
                {testimonial.quote}
              </blockquote>
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-muted text-muted-foreground">
                    {testimonial.industry}
                  </span>
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">
                  Results: {testimonial.results}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Social Proof Note */}
        <section className="mt-16 rounded-lg border border-border bg-muted/30 p-8">
          <h2 className="text-xl font-bold">A Note on Results</h2>
          <p className="mt-3 text-muted-foreground">
            Every client testimonial here represents real results from actual campaigns. 
            Individual results vary based on factors like industry, budget, offer quality, and market conditions. 
            During our strategy call, I&apos;ll give you realistic expectations based on your specific situation—not 
            inflated promises.
          </p>
        </section>

        {/* CTA */}
        <section className="mt-16 text-center">
          <h2 className="text-2xl font-bold">Ready to Become the Next Success Story?</h2>
          <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
            Let&apos;s discuss your goals and see if we&apos;re a good fit to work together.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Book Your Free Strategy Call
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  )
}
