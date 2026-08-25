import {
  attendance,
  exams,
  fees,
  modules,
  schoolProfile,
  schoolStats,
  type ModuleKey,
} from "~/lib/school-data"

type ApiStats = {
  students: number
  teachers: number
  classes: number
  attendance: number
  feeCollection: number
  buses: number
}

type DashboardApiResponse = {
  profile: typeof schoolProfile
  stats: ApiStats
  todaysAttendance: readonly Record<string, string | number>[]
  feeSnapshot: readonly Record<string, string | number>[]
  upcomingExams: readonly Record<string, string | number>[]
}

const apiBase = process.env.BACKEND_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3900/api"

async function apiGet<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${apiBase}${path}`, { cache: "no-store" })
    if (!response.ok) return fallback
    return (await response.json()) as T
  } catch {
    return fallback
  }
}

function statsToCards(stats: ApiStats) {
  return [
    { label: "Students", value: String(stats.students), detail: `${stats.classes} active sections` },
    { label: "Teachers", value: String(stats.teachers), detail: "Staff directory" },
    { label: "Attendance", value: `${stats.attendance}%`, detail: "Today" },
    { label: "Fee Collection", value: `${stats.feeCollection}%`, detail: "Term 2" },
  ]
}

export async function getDashboardData() {
  const fallback = {
    profile: schoolProfile,
    stats: {
      students: 842,
      teachers: 56,
      classes: 32,
      attendance: 94.2,
      feeCollection: 78,
      buses: 12,
    },
    todaysAttendance: attendance,
    feeSnapshot: fees,
    upcomingExams: exams,
  }

  const data = await apiGet<DashboardApiResponse>("/school/dashboard", fallback)

  return {
    profile: data.profile,
    stats: statsToCards(data.stats),
    todaysAttendance: data.todaysAttendance,
    feeSnapshot: data.feeSnapshot,
    upcomingExams: data.upcomingExams,
  }
}

export async function getSchoolCollection(moduleKey: ModuleKey) {
  if (moduleKey === "settings") {
    const settings = await apiGet<Record<string, unknown>>("/school/settings", {})
    const entries = Object.entries(settings)
    if (entries.length) {
      return entries.map(([key, value]) => ({
        setting: key,
        value: Array.isArray(value) ? value.join(", ") : String(value),
        status: "Configured",
      }))
    }
  }

  const endpointMap: Partial<Record<ModuleKey, string>> = {
    students: "/school/students",
    student: "/school/students",
    teachers: "/school/staff",
    teacher: "/school/staff",
    staff: "/school/staff",
    classes: "/school/classes",
    class: "/school/classes",
    attendance: "/school/attendance",
    fees: "/school/fees",
    fee: "/school/fees",
    exams: "/school/exams",
    exam: "/school/exams",
    timetable: "/school/timetable",
    transport: "/school/transport",
    library: "/school/library",
    hostel: "/school/hostel",
    payroll: "/school/payroll",
    notifications: "/school/notifications",
    notification: "/school/notifications",
    reports: "/school/reports",
    report: "/school/reports",
  }

  const endpoint = endpointMap[moduleKey]
  if (!endpoint) return modules[moduleKey]

  return apiGet(endpoint, modules[moduleKey])
}

export { schoolStats }
