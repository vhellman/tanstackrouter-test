import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/')({
  component: DashboardIndexPage,
})

function DashboardIndexPage() {
  return (<>
      <div className="text-lg font-semibold">Dashboard overview</div>
      <div className="mt-2 text-sm text-muted-foreground">
        This is the index route under the dashboard layout.
      </div>
      </>
  )
}