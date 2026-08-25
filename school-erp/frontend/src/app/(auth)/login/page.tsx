import Link from "next/link"
import { GraduationCap } from "lucide-react"
import { Button } from "~/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-10">
      <Card className="w-full max-w-md rounded-lg">
        <CardHeader className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="size-6" />
          </div>
          <CardTitle className="text-2xl">SchoolERP login</CardTitle>
          <CardDescription>Demo account for Sunrise Public School</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="admin@sunrisepublicschool.test" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" defaultValue="password" />
            </div>
            <Button className="w-full" asChild>
              <Link href="/dashboard">Log in to ERP</Link>
            </Button>
          </form>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Need a staff test user? <Link href="/signup" className="text-primary">Create one</Link>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}
