import { Badge } from "~/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table"

type Row = Record<string, unknown>

function titleFromKey(key: string) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/^./, (letter) => letter.toUpperCase())
}

function statusVariant(value: string) {
  const normalized = value.toLowerCase()
  if (["paid", "active", "sent", "submitted", "processed", "ready", "clear", "on time", "linked"].includes(normalized)) {
    return "secondary" as const
  }
  if (["due", "delayed", "pending", "pending review"].includes(normalized)) {
    return "destructive" as const
  }
  return "outline" as const
}

export function ModuleOverview({
  title,
  description,
  rows,
}: {
  title: string
  description: string
  rows: readonly Row[]
}) {
  const columns = rows[0] ? Object.keys(rows[0]) : []

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Badge variant="outline">{rows.length} demo records</Badge>
      </div>

      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle>{title} records</CardTitle>
          <CardDescription>Seeded data for frontend and API testing.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((column) => (
                  <TableHead key={column}>{titleFromKey(column)}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, index) => (
                <TableRow key={String(row.id ?? row.name ?? row.title ?? index)}>
                  {columns.map((column) => {
                    const value = row[column]
                    const isStatus = column.toLowerCase().includes("status")
                    return (
                      <TableCell key={column}>
                        {isStatus ? (
                          <Badge variant={statusVariant(String(value))}>{String(value)}</Badge>
                        ) : (
                          String(value)
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
