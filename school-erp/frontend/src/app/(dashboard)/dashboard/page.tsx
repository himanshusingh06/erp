import Link from "next/link"
import { ArrowRight, Bus, CalendarCheck, IndianRupee, UsersRound } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card"
import { ModuleOverview } from "~/components/erp/module-overview"
import { getDashboardData, getSchoolCollection } from "~/lib/school-api"

export const dynamic = "force-dynamic"

const quickLinks = [
  { title: "Students", href: "/dashboard/people/students", icon: UsersRound, value: "842" },
  { title: "Attendance", href: "/dashboard/people/students/attendance", icon: CalendarCheck, value: "94.2%" },
  { title: "Fees", href: "/dashboard/finance/fees", icon: IndianRupee, value: "78%" },
  { title: "Transport", href: "/dashboard/operations/transport/routes", icon: Bus, value: "12" },
]

export default async function DashboardPage() {
  const data = await getDashboardData()
  const students = await getSchoolCollection("students")

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal">{data.profile.name}</h1>
          <p className="text-sm text-muted-foreground">
            {data.profile.board} | {data.profile.academicYear} | {data.profile.address}
          </p>
        </div>
        <Card className="max-w-md rounded-lg py-4">
          <CardContent className="text-sm">
            <p className="font-medium">{data.profile.principal}</p>
            <p className="text-muted-foreground">{data.profile.email} | {data.profile.phone}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.stats.map((stat) => (
          <Card key={stat.label} className="rounded-lg">
            <CardHeader className="gap-1">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">{stat.detail}</CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        {quickLinks.map((link) => {
          const Icon = link.icon
          return (
            <Link key={link.href} href={link.href} className="group">
              <Card className="h-full rounded-lg transition-colors group-hover:bg-muted/50">
                <CardContent className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="font-medium">{link.title}</p>
                      <p className="text-xs text-muted-foreground">{link.value} live demo metric</p>
                    </div>
                  </div>
                  <ArrowRight className="size-4 text-muted-foreground" />
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ModuleOverview
          title="Today Attendance"
          description="Class-wise attendance seeded for workflow testing."
          rows={data.todaysAttendance}
        />
        <ModuleOverview
          title="Fee Snapshot"
          description="Payment states for receipts, dues, and partial payments."
          rows={data.feeSnapshot}
        />
      </div>

      <ModuleOverview
        title="Recent Students"
        description="Admission and guardian records available in the dummy dataset."
        rows={students}
      />
    </div>
  )
}
