/**
 * 
 *  MOCKING A REST API FETCH
 * 
 */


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

export async function fetchUser(userId: string, timeout: number = 300): Promise<User> {
  console.log("Running fetch...")
  await new Promise((resolve) => setTimeout(resolve, timeout))

  const user = USERS.find((u) => u.id === userId)

  if (!user) {
    throw new Error(`User ${userId} not found`)
  }

  return user
}