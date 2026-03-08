# Lektion 8 — Route-arkitektur i större appar

Hittills i guiden har vi lagt både **route-logik och UI i samma fil**.

Det var ett medvetet val för att göra det enklare att förstå hur TanStack Router fungerar.

I större applikationer separerar man dock ofta:

- **route-logik** i `routes/`
- **UI-komponenter** i en `features/`-struktur

Detta gör kodbasen enklare att skala.

---

# Problemet med att lägga allt i routes

I små exempel är detta helt okej:

```tsx
export const Route = createFileRoute('/dashboard/users/$userId')({
  loader: async ({ params }) => fetchUser(params.userId),
  component: UserDetailPage,
})

function UserDetailPage() {
  const user = Route.useLoaderData()

  return (
    <div>
      <h3>User detail</h3>
      <p>{user.name}</p>
    </div>
  )
}
```

Men i större appar kan route-filer snabbt bli:

- svåra att läsa
- svåra att testa
- svåra att återanvända

---

# En vanlig struktur i större appar

Istället separerar man ansvaret.

```
src/
  routes/
    dashboard.users.$userId.tsx

  features/
    users/
      components/
        user-detail-view.tsx
```

Här ansvarar:

- **routes/** för navigation och route-logik
- **features/** för UI och domänlogik

---

# Uppdatera vår route

Öppna:

```
src/routes/dashboard.users.$userId.tsx
```

Uppdatera filen:

```tsx
import { createFileRoute } from '@tanstack/react-router'
import { fetchUser } from '../lib/users'
import { UserDetailView } from '../features/users/components/user-detail-view'

export const Route = createFileRoute('/dashboard/users/$userId')({
  loader: async ({ params }) => {
    return fetchUser(params.userId)
  },
  component: UserDetailRouteComponent,
})

function UserDetailRouteComponent() {
  const user = Route.useLoaderData()
  return <UserDetailView user={user} />
}
```

Nu innehåller route-filen endast:

- path
- loader
- route-komponent

---

# Skapa feature-komponenten

Skapa filen:

```
src/features/users/components/user-detail-view.tsx
```

Lägg till:

```tsx
import type { User } from '../../../lib/users'

type Props = {
  user: User
}

export function UserDetailView({ user }: Props) {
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

Denna komponent ansvarar nu enbart för **presentation**.

---

# Vad gör route-filen nu?

Route-filen fungerar som en **koppling mellan router och UI**.

Den ansvarar för:

- URL-struktur
- parametrar
- query-parametrar
- loaders
- navigation lifecycle

UI-komponenten ansvarar för:

- layout
- rendering
- styling

---

# Varför detta mönster fungerar bättre

När applikationen växer ger detta flera fördelar.

### 1. Routes blir enklare att förstå

Route-filer innehåller endast router-relaterad logik.

---

### 2. UI kan återanvändas

Feature-komponenter kan användas:

- i flera routes
- i dialogs
- i modals
- i Storybook
- i tester

---

### 3. Kodbasen blir mer skalbar

När nya funktioner läggs till kan de organiseras i features.

Exempel:

```
features/
  users/
  projects/
  billing/
```

Varje feature kan innehålla:

- komponenter
- hooks
- state
- api-anrop

---

# Viktig nyans

Det finns inget krav att göra detta från början.

För mindre appar är det helt okej att ha allt i route-filerna.

Men när projekt växer är detta ett mycket vanligt mönster.

---

# Kontrollfråga

Vad är huvudansvaret för en route-fil i en större applikation?

A)

Styling och layout

B)

Navigation och route-logik

C)

Global state-hantering

---

⬅️ **Föregående:** [Prefetching](07-prefetching.md)  
➡️ **Nästa lektion:** [Router-mönster](09-router-patterns.md)