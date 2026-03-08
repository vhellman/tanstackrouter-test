import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/users/')({
  validateSearch: (search) => ({
    q: typeof search.q === 'string' ? search.q : '',
  }),
  component: UsersPage,
})

function UsersPage() {
  const { q } = Route.useSearch()
    const navigate = Route.useNavigate()


  const users = [
    { id: '1', name: 'Ada Lovelace' },
    { id: '2', name: 'Grace Hopper' },
    { id: '3', name: 'Alan Turing' },
  ]

  return (
    <>
      <div className="text-lg font-semibold mb-4">Users</div>

      <Input
        placeholder="Search users..."
        value={q}
        onChange={(e) =>
          navigate({
            search: { q: e.target.value },
          })
        }
      />
      <div className="flex gap-4 mt-6">
        {users.map((u) => (
          <Card key={u.id} className="p-4">
            <Button asChild variant="ghost">
              <Link 
                to="/dashboard/users/$userId" 
                params={{ userId: u.id }}
                preload="intent"
              >
                {u.name}
              </Link>
            </Button>
          </Card>
        ))}
      </div>
    </>
  )
}