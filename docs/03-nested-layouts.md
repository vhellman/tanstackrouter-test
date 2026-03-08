# Lektion 3 — Nästlade layouts

En av de största styrkorna i TanStack Router är **nästlade layouts**.

De gör det möjligt att bygga applikationer där delar av gränssnittet är kvar medan endast innehållet byts ut.

Exempel:

- sidomeny som alltid är synlig
- toppnavigation
- dashboard-layout

Detta gör att UI känns **snabbare och mer stabilt**.

---

# Route-trädet

Just nu har vi detta:

```
/
dashboard
```

Vi ska nu utöka strukturen.

```
/
dashboard
dashboard/users
```

Det skapar följande route-träd:

```
RootLayout
  DashboardLayout
    DashboardIndex
    UsersPage
```

---

# Hur detta renderas

När vi navigerar till:

```
/dashboard
```

renderas:

```
RootLayout
  DashboardLayout
    DashboardIndex
```

När vi navigerar till:

```
/dashboard/users
```

renderas:

```
RootLayout
  DashboardLayout
    UsersPage
```

Observera att **RootLayout och DashboardLayout alltid är kvar**.

Endast innehållet i `<Outlet />` byts ut.

---

# Uppdatera Dashboard-route till en layout

Öppna filen:

```
src/routes/dashboard.tsx
```

Uppdatera den till en layout-route:

```tsx
import { createFileRoute, Outlet, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayout,
})

function DashboardLayout() {
  return (
    <div style={{ display: 'flex', gap: 20 }}>
      <aside>
        <h3>Dashboard</h3>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Link to="/dashboard">Overview</Link>
          <Link to="/dashboard/users">Users</Link>
        </nav>
      </aside>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
```

---

# Vad händer här?

`DashboardLayout` fungerar nu som en **layout-route**.

Det betyder att alla routes under `/dashboard` kommer att renderas i denna `<Outlet />`.

---

# Skapa Dashboard index-route

Vi behöver en sida för `/dashboard`.

Skapa filen:

```
src/routes/dashboard.index.tsx
```

Lägg till:

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/')({
  component: DashboardIndexPage,
})

function DashboardIndexPage() {
  return <div>Dashboard overview</div>
}
```

Denna route visas när användaren går till:

```
/dashboard
```

---

# Skapa Users-route

Nu lägger vi till en route för users.

Skapa filen:

```
src/routes/dashboard.users.tsx
```

Lägg till:

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/users')({
  component: UsersPage,
})

function UsersPage() {
  return <div>Users list</div>
}
```

---

# Testa resultatet

Starta appen och navigera mellan:

```
/dashboard
```

och

```
/dashboard/users
```

Observera att:

- dashboard-layouten ligger kvar
- endast innehållet i `<Outlet />` ändras

---

# Kontrollfråga

När vi navigerar till:

```
/dashboard/users
```

vilka komponenter renderas?

A)

```
UsersPage
```

B)

```
RootLayout
UsersPage
```

C)

```
RootLayout
DashboardLayout
UsersPage
```

---

⬅️ **Föregående:** [Router Setup](02-router-setup.md)  
➡️ **Nästa lektion:** [Route-parametrar](04-route-params.md)