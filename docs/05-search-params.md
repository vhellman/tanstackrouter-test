# Lektion 5 — Query-parametrar

Nu ska vi arbeta med **query-parametrar**.

Query-parametrar används ofta för att representera UI-state i URL:en.

Exempel:

```
/dashboard/users?q=ada
/dashboard/users?page=2
/dashboard/users?sort=name
```

Detta gör att:

- state kan delas via URL
- användaren kan bokmärka sidan
- back/forward fungerar korrekt

---

# Parametrar vs Query-parametrar

Route-parametrar används för att **identifiera resurser**.

Exempel:

```
/users/123
```

Query-parametrar används för att **filtrera eller konfigurera vyer**.

Exempel:

```
/users?q=ada
```

---

# Målet i denna lektion

Vi ska lägga till ett **sökfält** som uppdaterar URL:en.

Exempel:

```
/dashboard/users?q=ada
```

---

# Uppdatera Users index-route

Öppna:

```
src/routes/dashboard.users.index.tsx
```

Uppdatera filen:

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/users/')({
  validateSearch: (search) => ({
    q: typeof search.q === 'string' ? search.q : '',
  }),
  component: UsersIndex,
})

function UsersIndex() {
  const { q } = Route.useSearch()

  return (
    <div>
      <h3>Users</h3>
      <p>Search: {q}</p>
    </div>
  )
}
```

---

# Vad gör validateSearch?

`validateSearch` säkerställer att query-parametrarna har rätt format.

I vårt fall:

```ts
q: string
```

Om `q` saknas returnerar vi istället en tom sträng.

---

# Lägg till ett sökfält

Uppdatera komponenten:

```tsx
function UsersIndex() {
  const { q } = Route.useSearch()
  const navigate = Route.useNavigate()

  return (
    <div>
      <h3>Users</h3>

      <input
        value={q}
        placeholder="Search users"
        onChange={(e) =>
          navigate({
            search: (prev) => ({
              ...prev,
              q: e.target.value,
            }),
            replace: true,
          })
        }
      />
    </div>
  )
}
```

---

# Vad händer här?

När användaren skriver i inputfältet:

1. `navigate()` körs
2. query-parametern uppdateras
3. URL:en förändras

Exempel:

```
/dashboard/users?q=ada
```

---

# Varför använda replace?

```ts
replace: true
```

utan `replace` skulle varje tangenttryck skapa en ny historikpost.

Det skulle göra att användaren måste trycka "back" många gånger.

---

# URL som source of truth

I denna modell är **URL:en sanningen**.

Komponenten läser state från:

```ts
Route.useSearch()
```

och uppdaterar state via:

```ts
navigate()
```

Det gör att:

- back/forward fungerar
- länkar kan delas
- state kan återställas

---

# Testa resultatet

Navigera till:

```
/dashboard/users
```

Skriv något i sökfältet.

URL:en ska uppdateras till exempelvis:

```
/dashboard/users?q=ada
```

---

# Kontrollfråga

När någon öppnar:

```
/dashboard/users?q=grace
```

vad händer?

A)

Routern ignorerar query-parametern

B)

`Route.useSearch()` returnerar `{ q: "grace" }`

C)

Applikationen kraschar

---

⬅️ **Föregående:** [Route-parametrar](04-route-params.md)  
➡️ **Nästa lektion:** [Route loaders](06-loaders.md)