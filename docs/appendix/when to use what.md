# Lektion 10 — När använder man vad?

Nu har vi gått igenom de viktigaste delarna av TanStack Router.

Denna lektion fungerar som en **snabb referens** för vanliga situationer.

När du bygger nya routes kan du använda denna guide för att snabbt avgöra vilket verktyg som passar bäst.

---

# Route-parametrar

Använd route-parametrar när du vill **identifiera en specifik resurs**.

Exempel:

```
/users/123
/projects/42
/orders/9001
```

Definition:

```tsx
createFileRoute('/users/$userId')
```

Hämtas i komponent:

```tsx
const { userId } = Route.useParams()
```

---

# Query-parametrar

Använd query-parametrar när du vill **filtrera eller konfigurera en vy**.

Exempel:

```
/users?q=ada
/users?page=2
/users?sort=name
```

Hämtas via:

```tsx
const search = Route.useSearch()
```

Vanliga användningsområden:

- sökning
- filtrering
- pagination
- sortering

---

# Layout-routes

Använd layout-routes när flera sidor delar samma UI.

Exempel:

```
/dashboard
/dashboard/users
/dashboard/settings
```

Route-träd:

```
RootLayout
  DashboardLayout
    UsersPage
    SettingsPage
```

Layout-komponenter innehåller ofta:

- navigation
- sidomeny
- header

---

# Index-routes

Index-routes används för att definiera **standardvyn för en route**.

Exempel:

```
/dashboard
```

Fil:

```
dashboard.index.tsx
```

Index-routes gör att du kan ha en default-sida utan att skapa en ny path.

---

# Loaders

Loaders används när data behöver hämtas **innan en sida renderas**.

Exempel:

```tsx
loader: async ({ params }) => {
  return fetchUser(params.userId)
}
```

Detta gör att:

- komponenten alltid får färdig data
- loading och errors kan hanteras av routern

---

# Prefetching

Prefetching gör att routes kan **förladdas innan navigation sker**.

Exempel:

```tsx
<Link
  to="/dashboard/users/$userId"
  params={{ userId: user.id }}
  preload="intent"
/>
```

Detta kan göra navigation nästan omedelbar.

---

# Route-arkitektur

I större applikationer är det vanligt att separera:

```
routes/
features/
```

Routes innehåller:

- path
- params
- query
- loaders
- navigation-logik

Features innehåller:

- UI-komponenter
- hooks
- domänlogik

---

# Snabb guide

| Situation | Lösning |
|---|---|
| Identifiera resurs | Route-param |
| Filtrera data | Query-param |
| Dela UI mellan sidor | Layout-route |
| Standardvy för route | Index-route |
| Hämta data före render | Loader |
| Snabbare navigation | Prefetching |

---

# Sammanfattning

Om du förstår följande koncept kan du bygga majoriteten av alla TanStack Router-applikationer:

- route-träd
- layout-routes
- parametrar
- query-parametrar
- loaders
- prefetching

Detta är **20% av funktionerna som ger 80% av värdet**.