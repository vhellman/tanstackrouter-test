import { createFileRoute, Link } from '@tanstack/react-router'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { fetchUser } from '@/lib/users'

export const Route = createFileRoute('/dashboard/users/$userId')({
  component: UserDetailPage,
  
  pendingComponent: () => <div className="p-4">Loading user...</div>,
  
  errorComponent: ({ error }) => (
    <div className="p-4 text-red-500">
      Failed to load user: {error.message}
    </div>
  ),
  
  loader: async ({ params }) => {
    return fetchUser(params.userId)
  },
})

function UserDetailPage() {
  const user = Route.useLoaderData()

  return (
    <Card className="p-4">
      <div className="text-lg font-semibold">User Detail</div>

      <div className="mt-4 space-y-2 text-sm">
        <div>
          <span className="font-medium">ID:</span> {user.id}
        </div>
        <div>
          <span className="font-medium">Name:</span> {user.name}
        </div>
        <div>
          <span className="font-medium">Email:</span> {user.email}
        </div>
      </div>

      <div className="mt-4">
        <Button asChild variant="outline">
          <Link to="/dashboard/users">Back to users</Link>
        </Button>
      </div>
    </Card>
  )
}