export type User = {
  id: string
  name: string
  email: string
}

const USERS: User[] = [
  { id: '1', name: 'Ada Lovelace', email: 'ada@example.com' },
  { id: '2', name: 'Grace Hopper', email: 'grace@example.com' },
  { id: '3', name: 'Alan Turing', email: 'alan@example.com' },
]

export async function fetchUser(userId: string): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  const user = USERS.find((u) => u.id === userId)

  if (!user) {
    throw new Error(`User ${userId} not found`)
  }

  return user
}