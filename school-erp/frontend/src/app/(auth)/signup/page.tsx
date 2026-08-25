import Link from "next/link"
import { UserPlus } from "lucide-react"
import { Button } from "~/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-10">
      <Card className="w-full max-w-md rounded-lg">
        <CardHeader className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <UserPlus className="size-6" />
          </div>
          <CardTitle className="text-2xl">Create staff user</CardTitle>
          <CardDescription>Single-school staff access for testing workflows</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First name</Label>
                <Input id="firstName" defaultValue="Nisha" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last name</Label>
                <Input id="lastName" defaultValue="Verma" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="nisha@sunrisepublicschool.test" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Input id="role" defaultValue="Teacher" />
            </div>
            <Button className="w-full" asChild>
              <Link href="/dashboard">Create demo user</Link>
            </Button>
          </form>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Already have access? <Link href="/login" className="text-primary">Log in</Link>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}
