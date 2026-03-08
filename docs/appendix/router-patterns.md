# Lektion 9 — Router-mönster

Nu har vi gått igenom de viktigaste delarna av TanStack Router.

I denna lektion tittar vi på några **vanliga mönster** som används i verkliga applikationer.

Dessa mönster hjälper till att hålla router-strukturen tydlig och skalbar.

---

# Mönster 1 — List → Detail

Detta är ett av de vanligaste mönstren i webapplikationer.

Exempel:

```
/dashboard/users
/dashboard/users/1
/dashboard/users/2
```

Route-struktur:

```
dashboard.users.tsx
dashboard.users.index.tsx
dashboard.users.$userId.tsx
```

Route-trädet:

```
DashboardLayout
  UsersLayout
    UsersIndex
    UserDetail
```

Detta gör att:

- listan kan visas till vänster
- detaljsidan visas till höger

eller att detaljsidan ersätter listan beroende på layout.

---

# Mönster 2 — Layout-routes

Layout-routes används för att dela UI mellan flera sidor.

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

Layout-komponenten innehåller ofta:

- navigation
- sidomeny
- header

---

# Mönster 3 — Index-routes

Index-routes används för standardvyer.

Exempel:

```
/dashboard
```

Route-fil:

```
dashboard.index.tsx
```

Detta gör att `/dashboard` får en sida utan att skapa en separat path.

---

# Mönster 4 — Feature-baserad struktur

När projekt växer är det vanligt att kombinera:

```
routes/
features/
```

Exempel:

```
src/
  routes/
    dashboard.users.$userId.tsx

  features/
    users/
      components/
      hooks/
      api/
```

Routes hanterar navigation.

Features hanterar UI och domänlogik.

---

# Mönster 5 — URL som state

TanStack Router gör det enkelt att använda URL:en som state.

Exempel:

```
/users?q=ada
/users?page=2
/users?sort=name
```

Detta gör att:

- användaren kan dela länkar
- back/forward fungerar korrekt
- state inte försvinner vid refresh

---

# Sammanfattning

De vanligaste router-mönstren är:

- list → detail
- layout-routes
- index-routes
- feature-struktur
- URL-driven state

Att följa dessa gör applikationer enklare att förstå.

---

# Kontrollfråga

Vilket mönster används för att visa en standardvy för en route?

A)

Layout-route

B)

Index-route

C)

Loader
