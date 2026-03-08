# Lektion 2 — Router Setup

I denna lektion ska vi sätta upp **TanStack Router i applikationen** och skapa våra första routes.

Målet är att få en enkel app där vi kan navigera mellan två sidor.

---

# Installera TanStack Router

Installera routern i projektet:

```bash
npm install @tanstack/react-router
```

---

# Projektstruktur

Vi kommer använda en enkel struktur för routes.

```
src/
  main.tsx
  router.tsx
  routes/
    __root.tsx
    index.tsx
    dashboard.tsx
```

Denna struktur fungerar bra för små projekt och är lätt att skala upp senare.

---

# Root Route

Alla TanStack Router-appar har en **root route**.

Den fungerar som baslayout för hela applikationen.

Skapa filen:

```
src/routes/__root.tsx
```

Lägg till följande kod:

```tsx
import { Outlet, createRootRoute, Link } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <div>
      <h1>My App</h1>

      <nav style={{ display: 'flex', gap: 12 }}>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <hr />

      <Outlet />
    </div>
  )
}
```

---

# Vad gör `<Outlet />`?

`<Outlet />` är platsen där **child-routes renderas**.

Om `<Outlet />` saknas kommer child-routes inte att visas.

Detta är en av de viktigaste byggstenarna i TanStack Router.

---

# Skapa Home-route

Skapa filen:

```
src/routes/index.tsx
```

Lägg till:

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return <div>Home Page</div>
}
```

---

# Skapa Dashboard-route

Skapa filen:

```
src/routes/dashboard.tsx
```

Lägg till:

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: DashboardPage,
})

function DashboardPage() {
  return <div>Dashboard</div>
}
```

---

# Skapa routern

Nu måste vi skapa själva router-instansen.

Skapa filen:

```
src/router.tsx
```

Lägg till:

```tsx
import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export const router = createRouter({
  routeTree,
})
```

`routeTree.gen` genereras automatiskt när du använder file-based routing.

---

# Koppla routern till React

Öppna:

```
src/main.tsx
```

Lägg till:

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './router'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
```

Nu vet React vilken router som ska användas.

---

# Testa navigation

Starta utvecklingsservern:

```bash
npm run dev
```

Testa att navigera mellan:

```
/
```

och

```
/dashboard
```

Navigationen ska ske **utan att sidan laddas om**.

---

# Kontrollfråga

Vad gör `<Outlet />`?

A)

Den hanterar navigation

B)

Den renderar matchande child-route

C)

Den hämtar data

D)

Den validerar parametrar

---

⬅️ **Föregående:** [Mental modell](01-mental-model.md)  
➡️ **Nästa lektion:** [Nästlade layouts](03-nested-layouts.md)