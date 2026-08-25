import Link from "next/link"
import { ArrowRight, Globe, HeadphonesIcon, Lock, Zap } from "lucide-react"
import { Button } from "~/components/ui/button"

const trustBadges = [
  { icon: Zap, label: "Fast local testing" },
  { icon: Globe, label: "Separate hosting" },
  { icon: Lock, label: "School-level isolation" },
  { icon: HeadphonesIcon, label: "Admin support" },
]

export function CtaSection() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-lg bg-primary px-8 py-16 text-center text-primary-foreground shadow-lg">
          <h2 className="text-3xl font-bold tracking-normal sm:text-4xl">
            Ready to test school operations?
          </h2>
          <p className="mt-4 text-primary-foreground/80">
            Use the seeded dashboard and APIs to test daily workflows before
            connecting production data.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-1.5"
              >
                Open Dashboard
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/50 bg-transparent text-primary-foreground shadow-none hover:bg-primary-foreground/15 hover:text-primary-foreground"
              asChild
            >
              <Link href="/dashboard/admin/settings">View Setup</Link>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {trustBadges.map((badge) => {
              const Icon = badge.icon
              return (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 text-sm text-primary-foreground/80"
                >
                  <Icon className="size-4" />
                  {badge.label}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
