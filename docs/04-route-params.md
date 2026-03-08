# Lektion 4 — Route-parametrar

Nu ska vi lägga till **dynamiska routes**.

Detta gör att vi kan navigera till olika resurser baserat på ett id i URL:en.

Exempel:

```
/dashboard/users/1
/dashboard/users/2
/dashboard/users/3
```

Istället för att skapa en route för varje användare använder vi **route-parametrar**.

---

# Parametrar i TanStack Router

I file-based routing definieras parametrar med `$`.

Exempel:

```
$paramName
```

Så en route för användare blir:

```
/dashboard/users/$userId
```

---

# Route-trädet

Efter denna lektion kommer vårt route-träd se ut så här:

```
RootLayout
  DashboardLayout
    UsersLayout
      UsersIndex
      UserDetail
```

URL-strukturen:

```
/dashboard/users
/dashboard/users/1
/dashboard/users/2
```

---

# Uppdatera Users-route till en layout

För att kunna rendera både en lista **och** en detaljsida behöver `/users` bli en layout-route.

Öppna:

```
src/routes/dashboard.users.tsx
```

Uppdatera filen:

```tsx
import { createFileRoute, Outlet, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/users')({
  component: UsersLayout,
})

function UsersLayout() {
  const users = [
    { id: '1', name: 'Ada Lovelace' },
    { id: '2', name: 'Grace Hopper' },
    { id: '3', name: 'Alan Turing' },
  ]

  return (
    <div style={{ display: 'flex', gap: 40 }}>
      <aside>
        <h3>Users</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {users.map((user) => (
            <Link
              key={user.id}
              to="/dashboard/users/$userId"
              params={{ userId: user.id }}
            >
              {user.name}
            </Link>
          ))}
        </div>
      </aside>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
```

Nu fungerar `/dashboard/users` som en **layout**.

---

# Skapa Users index-route

Vi behöver en standardvy när ingen användare är vald.

Skapa filen:

```
src/routes/dashboard.users.index.tsx
```

Lägg till:

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/users/')({
  component: UsersIndex,
})

function UsersIndex() {
  return <div>Select a user</div>
}
```

Denna sida visas vid:

```
/dashboard/users
```

---

# Skapa User detail-route

Nu skapar vi detaljsidan.

Skapa filen:

```
src/routes/dashboard.users.$userId.tsx
```

Lägg till:

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/users/$userId')({
  component: UserDetailPage,
})

function UserDetailPage() {
  const { userId } = Route.useParams()

  return (
    <div>
      <h3>User detail</h3>
      <p>User ID: {userId}</p>
    </div>
  )
}
```

---

# Vad händer här?

När vi navigerar till:

```
/dashboard/users/1
```

gör routern följande:

1. matchar `/dashboard`
2. matchar `/dashboard/users`
3. matchar `/dashboard/users/$userId`

Det renderar:

```
RootLayout
  DashboardLayout
    UsersLayout
      UserDetailPage
```

Parametern `userId` hämtas via:

```ts
Route.useParams()
```

---

# Testa resultatet

Navigera till:

```
/dashboard/users
```

och klicka på en användare.

URL:en ska ändras till exempelvis:

```
/dashboard/users/1
```

och detaljsidan ska visas.

---

# Kontrollfråga

Hur definierar man en dynamisk parameter i TanStack Router?

A)

```
:userId
```

B)

```
$userId
```

C)

```
{userId}
```

---

⬅️ **Föregående:** [Nästlade layouts](03-nested-layouts.md)  
➡️ **Nästa lektion:** [Query-parametrar](05-search-params.md)