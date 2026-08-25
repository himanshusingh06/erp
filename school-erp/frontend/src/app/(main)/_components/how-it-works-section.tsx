import { Badge } from "~/components/ui/badge"

const steps = [
  {
    step: "01",
    title: "Configure School Profile",
    desc: "Set one school profile, academic year, classes, departments, and roles.",
  },
  {
    step: "02",
    title: "Load School Data",
    desc: "Use seeded records first, then import students, staff, fees, and historical data.",
  },
  {
    step: "03",
    title: "Deploy Separately",
    desc: "Host the ERP as its own application for the school and connect production services.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4">Setup</Badge>
          <h2 className="text-3xl font-bold tracking-normal sm:text-4xl">
            From dummy data to school-ready
          </h2>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-3">
          {steps.map((item, index) => (
            <div key={item.step} className="relative text-center">
              {index < steps.length - 1 && (
                <div
                  aria-hidden
                  className="absolute left-[calc(50%+2rem)] top-6 hidden h-px w-[calc(100%-4rem)] bg-border sm:block"
                />
              )}
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {item.step}
              </div>
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
