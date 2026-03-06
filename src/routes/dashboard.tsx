import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayout,
})

function DashboardLayout() {
  return (
    <div className="grid gap-4 md:grid-cols-[220px_1fr]">
      <aside className="md:sticky md:top-4 md:self-start">
          <div className="px-1 pb-2 text-sm font-medium text-muted-foreground">
            Dashboard
          </div>

          <div className="flex flex-col gap-1">
            <Button asChild variant="ghost" className="justify-start">
              <Link 
                to="/"
                activeProps={{ className: 'font-semibold text-foreground' }}
                inactiveProps={{ className: 'text-muted-foreground' }}

              >
                Overview
              </Link>
            </Button>

            <Button asChild variant="ghost" className="justify-start">
              <Link
                to="/dashboard/users"
                activeProps={{ className: 'font-semibold text-foreground' }}
                inactiveProps={{ className: 'text-muted-foreground' }}
              >
                Users
              </Link>
            </Button>
          </div>

          <Separator className="my-3" />

          <div className="px-1 text-xs text-muted-foreground">
            Nested routes render on the right.
          </div>
      </aside>

      <section>
        <Outlet />
      </section>
    </div>
  )
}