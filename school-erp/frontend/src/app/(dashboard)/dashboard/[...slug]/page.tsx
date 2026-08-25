import { ModuleOverview } from "~/components/erp/module-overview"
import { getSchoolCollection } from "~/lib/school-api"
import { modules, type ModuleKey } from "~/lib/school-data"

export const dynamic = "force-dynamic"

function formatSegment(segment: string) {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

function resolveModule(slug: string[]): ModuleKey | null {
  const direct = slug.at(-1)
  if (direct && direct in modules) return direct as ModuleKey

  const aliases: Record<string, ModuleKey> = {
    "admission-records": "students",
    profiles: "students",
    discipline: "students",
    "health-records": "students",
    "id-cards": "students",
    "promotions-transfers": "students",
    alumni: "students",
    guardians: "parents",
    "fee-collection": "fees",
    invoices: "fees",
    payments: "fees",
    routes: "transport",
    vehicles: "transport",
    drivers: "transport",
    "lesson-plans": "timetable",
    "school-setup": "settings",
    profile: "settings",
    branches: "settings",
    "schools-branches": "settings",
    "academic-years": "settings",
    "terms-semesters": "settings",
    departments: "settings",
  }

  for (const segment of [...slug].reverse()) {
    if (segment in aliases) return aliases[segment]
  }

  return null
}

export default async function DashboardModulePage({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params
  const title = slug.map(formatSegment).join(" / ")
  const moduleKey = resolveModule(slug)

  if (!moduleKey) {
    return (
      <ModuleOverview
        title={title}
        description="This ERP workflow is ready for module-specific records."
        rows={[{ feature: title, status: "Ready" }]}
      />
    )
  }

  return (
    <ModuleOverview
      title={title}
      description="Records for testing this ERP workflow."
      rows={await getSchoolCollection(moduleKey)}
    />
  )
}
