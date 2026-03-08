# Lektion 1 — TanStack Routers mentala modell

Innan vi börjar skriva kod är det viktigt att förstå hur TanStack Router **tänker kring routing**.

Många routrar fungerar ungefär så här:

URL → Komponent

TanStack Router fungerar istället mer så här:

URL  
↓  
Route matchas  
↓  
Parametrar parsas  
↓  
Query-parametrar valideras  
↓  
Loader körs (valfritt)  
↓  
Komponentträdet renderas

Det betyder att **route-objektet är centrum i systemet**, inte komponenten.

---

# Routes är mer än bara paths

I TanStack Router kan en route definiera:

- path
- parametrar
- query-parametrar
- loaders
- komponent
- felhantering
- pending-state

En route fungerar därför mer som en **controller**, medan React-komponenten ansvarar för **presentation**.

---

# Route-trädet

Routes organiseras i ett **träd**.

Exempel:

```
/
dashboard
dashboard/users
dashboard/users/$userId
```

Detta skapar ett komponentträd som ser ut så här:

```
RootLayout
  DashboardLayout
    UsersLayout
      UsersIndex
      UserDetail
```

Varje nivå kan rendera UI som delas mellan flera sidor.

---

# Layout-routes

En layout-route kan innehålla gemensamt UI.

Exempel:

```tsx
function DashboardLayout() {
  return (
    <div>
      <Sidebar />
      <Outlet />
    </div>
  )
}
```

`<Outlet />` är platsen där **child-routes renderas**.

Detta gör det möjligt att ha gemensamma element som:

- navigation
- dashboards
- sidomenyer
- layoutstruktur

utan att dessa komponenter behöver monteras om vid varje navigation.

---

# Route lifecycle

När en navigation sker händer följande:

```
match route
↓
parse params
↓
validate search params
↓
run loader
↓
render component
```

Senare i guiden kommer vi också se:

- pending states
- error states
- prefetching

---

# 80/20-regeln

Om du förstår följande fem saker kan du bygga majoriteten av alla applikationer:

1. Route-träd  
2. Layout-routes + `<Outlet />`  
3. Parametrar  
4. Query-parametrar  
5. Loaders  

Resten bygger vidare på dessa koncept.

---

# Kontrollfråga

Om vi navigerar till:

```
/dashboard/users/42
```

Vilka komponenter renderas?

A)

```
UserDetailPage
```

B)

```
UsersPage
UserDetailPage
```

C)

```
RootLayout
DashboardLayout
UsersLayout
UserDetailPage
```

Fundera på detta innan du går vidare.

---

⬅️ **Föregående:** [README](README.md)  
➡️ **Nästa lektion:** [Router Setup](02-router-setup.md)