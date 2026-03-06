import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Link, Outlet, createRootRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="min-h-dvh">
      <header className="border-b">
        <div className="mx-auto flex max-w-8xl items-center justify-between p-4">
          <div className="text-lg font-semibold">My App</div>

          <nav className="flex items-center gap-2">
            <Button asChild variant="ghost">
              <Link
                to="/"
                activeProps={{ className: 'font-semibold text-foreground' }}
                inactiveProps={{ className: 'text-muted-foreground' }}
                >
                Home
                </Link>
            </Button>

            <Button asChild variant="ghost">
              <Link
                to="/dashboard"
                activeProps={{ className: 'font-semibold text-foreground' }}
                inactiveProps={{ className: 'text-muted-foreground' }}
                >
                Dashboard
                </Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-8xl p-4">
        <Outlet />
      </main>
    </div>
  )
}

<TanStackRouterDevtools />