export const schoolProfile = {
  name: "Sunrise Public School",
  code: "SPS-001",
  board: "CBSE",
  academicYear: "2026-2027",
  principal: "Dr. Ananya Sharma",
  phone: "+91 98765 43210",
  email: "office@sunrisepublicschool.test",
  address: "21 Knowledge Park, Jaipur, Rajasthan",
}

export const schoolStats = [
  { label: "Students", value: "842", detail: "32 active sections" },
  { label: "Teachers", value: "56", detail: "8 departments" },
  { label: "Attendance", value: "94.2%", detail: "Today" },
  { label: "Fee Collection", value: "78%", detail: "Term 2" },
]

export const students = [
  {
    id: "stu-1001",
    admissionNo: "SPS/2026/1001",
    name: "Aarav Mehta",
    className: "8-A",
    guardian: "Ritika Mehta",
    phone: "+91 90000 10001",
    attendance: "96%",
    status: "Paid",
  },
  {
    id: "stu-1002",
    admissionNo: "SPS/2026/1002",
    name: "Diya Nair",
    className: "7-B",
    guardian: "Manoj Nair",
    phone: "+91 90000 10002",
    attendance: "91%",
    status: "Due",
  },
  {
    id: "stu-1003",
    admissionNo: "SPS/2026/1003",
    name: "Kabir Khan",
    className: "10-C",
    guardian: "Sara Khan",
    phone: "+91 90000 10003",
    attendance: "98%",
    status: "Paid",
  },
  {
    id: "stu-1004",
    admissionNo: "SPS/2026/1004",
    name: "Meera Iyer",
    className: "12-A",
    guardian: "Lakshmi Iyer",
    phone: "+91 90000 10004",
    attendance: "88%",
    status: "Partial",
  },
]

export const staff = [
  { id: "emp-201", name: "Nisha Verma", role: "Mathematics Teacher", department: "Academics", phone: "+91 91000 00201", status: "Active" },
  { id: "emp-202", name: "Rohan Sen", role: "Science Teacher", department: "Academics", phone: "+91 91000 00202", status: "Active" },
  { id: "emp-203", name: "Pooja Kapoor", role: "Accounts Officer", department: "Finance", phone: "+91 91000 00203", status: "Active" },
]

export const classes = [
  { id: "cls-8a", name: "8-A", teacher: "Nisha Verma", students: "34", room: "B-204", status: "Active" },
  { id: "cls-7b", name: "7-B", teacher: "Rohan Sen", students: "31", room: "A-108", status: "Active" },
  { id: "cls-10c", name: "10-C", teacher: "Arvind Rao", students: "38", room: "C-302", status: "Active" },
  { id: "cls-12a", name: "12-A", teacher: "Farah Ali", students: "29", room: "D-101", status: "Active" },
]

export const attendance = [
  { className: "8-A", present: "32", absent: "2", percentage: "94.1%", status: "Submitted" },
  { className: "7-B", present: "30", absent: "1", percentage: "96.8%", status: "Submitted" },
  { className: "10-C", present: "35", absent: "3", percentage: "92.1%", status: "Pending review" },
  { className: "12-A", present: "27", absent: "2", percentage: "93.1%", status: "Submitted" },
]

export const fees = [
  { receipt: "RCPT-4501", student: "Aarav Mehta", className: "8-A", amount: "INR 42,000", status: "Paid" },
  { receipt: "RCPT-4502", student: "Diya Nair", className: "7-B", amount: "INR 18,000", status: "Due" },
  { receipt: "RCPT-4503", student: "Kabir Khan", className: "10-C", amount: "INR 46,000", status: "Paid" },
  { receipt: "RCPT-4504", student: "Meera Iyer", className: "12-A", amount: "INR 24,000", status: "Partial" },
]

export const exams = [
  { id: "exam-1", name: "Mid Term Mathematics", className: "8-A", date: "12 Sep 2026", status: "Scheduled" },
  { id: "exam-2", name: "Science Practical", className: "10-C", date: "18 Sep 2026", status: "Scheduled" },
  { id: "exam-3", name: "Pre-board English", className: "12-A", date: "04 Oct 2026", status: "Draft" },
]

export const timetable = [
  { day: "Monday", period: "09:00-09:45", className: "8-A", subject: "Mathematics", teacher: "Nisha Verma" },
  { day: "Monday", period: "09:45-10:30", className: "10-C", subject: "Physics", teacher: "Rohan Sen" },
  { day: "Tuesday", period: "11:00-11:45", className: "12-A", subject: "English", teacher: "Farah Ali" },
]

export const transport = [
  { route: "Route 1", driver: "Mahesh Yadav", vehicle: "RJ14 AB 1022", students: "48", status: "On time" },
  { route: "Route 4", driver: "Imran Sheikh", vehicle: "RJ14 AB 2145", students: "42", status: "Delayed" },
  { route: "Route 7", driver: "Suresh Patel", vehicle: "RJ14 AB 8871", students: "51", status: "On time" },
]

export const library = [
  { accessionNo: "LIB-8821", title: "Wings of Fire", issuedTo: "Kabir Khan", dueDate: "02 Sep 2026", status: "Issued" },
  { accessionNo: "LIB-8830", title: "The Blue Umbrella", issuedTo: "Diya Nair", dueDate: "05 Sep 2026", status: "Issued" },
]

export const hostel = [
  { block: "Girls Block A", warden: "Smita Joshi", occupancy: "86/100", issues: "1", status: "Open" },
  { block: "Boys Block B", warden: "Vikram Saini", occupancy: "92/110", issues: "0", status: "Clear" },
]

export const payroll = [
  { employee: "Nisha Verma", role: "Teacher", gross: "INR 62,000", status: "Processed" },
  { employee: "Rohan Sen", role: "Teacher", gross: "INR 64,000", status: "Processed" },
  { employee: "Pooja Kapoor", role: "Accounts Officer", gross: "INR 52,000", status: "Pending" },
]

export const notifications = [
  { title: "Fee reminder", audience: "Parents", channel: "SMS", status: "Queued" },
  { title: "Exam schedule published", audience: "Students", channel: "App", status: "Sent" },
  { title: "Staff meeting", audience: "Staff", channel: "Email", status: "Sent" },
]

export const reports = [
  { name: "Attendance Summary", owner: "Admin Office", updatedAt: "24 Aug 2026", status: "Ready" },
  { name: "Fee Defaulters", owner: "Accounts", updatedAt: "23 Aug 2026", status: "Ready" },
  { name: "Class Performance", owner: "Academics", updatedAt: "22 Aug 2026", status: "Draft" },
]

export const settings = [
  { key: "Academic year", value: schoolProfile.academicYear, status: "Active" },
  { key: "SMS gateway", value: "Demo Gateway", status: "Test mode" },
  { key: "Payment gateway", value: "Test Mode", status: "Enabled" },
  { key: "Deployment model", value: "Single school", status: "Locked" },
]

export const modules = {
  students,
  student: students,
  teachers: staff,
  teacher: staff,
  staff,
  parents: students.map((student) => ({
    student: student.name,
    guardian: student.guardian,
    className: student.className,
    phone: student.phone,
    status: "Linked",
  })),
  parent: students.map((student) => ({
    student: student.name,
    guardian: student.guardian,
    className: student.className,
    phone: student.phone,
    status: "Linked",
  })),
  classes,
  class: classes,
  attendance,
  fees,
  fee: fees,
  exams,
  exam: exams,
  timetable,
  transport,
  library,
  hostel,
  payroll,
  notifications,
  notification: notifications,
  reports,
  report: reports,
  results: exams.map((exam) => ({
    exam: exam.name,
    className: exam.className,
    published: exam.status === "Scheduled" ? "No" : "Draft",
    status: exam.status,
  })),
  result: exams.map((exam) => ({
    exam: exam.name,
    className: exam.className,
    published: exam.status === "Scheduled" ? "No" : "Draft",
    status: exam.status,
  })),
  settings,
} as const

export type ModuleKey = keyof typeof modules
