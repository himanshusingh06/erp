import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "~/components/ui/badge"
import { Button } from "~/components/ui/button"

const stats = [
  { value: "842", label: "Students" },
  { value: "56", label: "Staff Members" },
  { value: "32", label: "Class Sections" },
  { value: "12", label: "Bus Routes" },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-6 gap-1.5 py-1 text-xs">
            <span className="size-1.5 rounded-full bg-green-500" />
            Seeded ERP workspace
          </Badge>

          <h1 className="text-4xl font-bold tracking-normal text-foreground sm:text-5xl lg:text-6xl">
            SchoolERP for daily school operations
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Manage academics, people, finance, transport, library, hostel, and
            reports from one dashboard with dummy data ready for testing.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Open Demo Dashboard <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#features">See Features</Link>
            </Button>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Admin, academics, finance, transport, library, and reporting workflows included.
          </p>
        </div>

        <div className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold tracking-normal">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
