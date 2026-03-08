# Lektion 6 — Route Loaders

Nu ska vi introducera **route loaders**.

En loader gör det möjligt för en route att hämta data **innan komponenten renderas**.

Istället för detta:

```
Component mounts
↓
fetch data
↓
set state
↓
render
```

kan vi göra detta:

```
navigate
↓
route loader hämtar data
↓
komponenten renderas med färdig data
```

Det gör navigation mer förutsägbar.

---

# Målet i denna lektion

När vi navigerar till:

```
/dashboard/users/1
```

ska routern hämta användaren innan sidan visas.

---

# Skapa en fake API-funktion

Skapa en ny fil:

```
src/lib/users.ts
```

Lägg till:

```ts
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
    throw new Error('User not found')
  }

  return user
}
```

Detta simulerar ett API-anrop.

---

# Lägg till en loader i route

Öppna:

```
src/routes/dashboard.users.$userId.tsx
```

Uppdatera filen:

```tsx
import { createFileRoute } from '@tanstack/react-router'
import { fetchUser } from '../lib/users'

export const Route = createFileRoute('/dashboard/users/$userId')({
  loader: async ({ params }) => {
    return fetchUser(params.userId)
  },
  component: UserDetailPage,
})
```

---

# Läs data i komponenten

Nu kan komponenten läsa loader-data.

```tsx
function UserDetailPage() {
  const user = Route.useLoaderData()

  return (
    <div>
      <h3>User detail</h3>

      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  )
}
```

Komponenten behöver **inte själv hämta data**.

---

# Vad händer nu?

När vi navigerar till:

```
/dashboard/users/1
```

sker detta:

```
match route
↓
run loader
↓
loader hämtar användare
↓
render komponent
```

Det betyder att komponenten alltid får **färdig data**.

---

# Pending-state

En loader kan ta tid.

Vi kan visa ett loading-state.

Uppdatera routen:

```tsx
export const Route = createFileRoute('/dashboard/users/$userId')({
  loader: async ({ params }) => {
    return fetchUser(params.userId)
  },
  pendingComponent: () => <div>Loading user...</div>,
  component: UserDetailPage,
})
```

Nu visas loading-komponenten medan data hämtas.

---

# Error-state

Om loadern kastar ett fel kan vi visa ett error-state.

```tsx
export const Route = createFileRoute('/dashboard/users/$userId')({
  loader: async ({ params }) => {
    return fetchUser(params.userId)
  },

  pendingComponent: () => <div>Loading user...</div>,

  errorComponent: ({ error }) => (
    <div>Failed to load user: {error.message}</div>
  ),

  component: UserDetailPage,
})
```

Nu hanterar routern:

- loading
- errors
- data

---

# Kontrollfråga

Vad är komponentens ansvar när vi använder loaders?

A)

Bestämma när data ska hämtas

B)

Hämta data själv

C)

Rendera data som redan laddats

---

⬅️ **Föregående:** [Query-parametrar](05-search-params.md)  
➡️ **Nästa lektion:** [Prefetching](07-prefetching.md)