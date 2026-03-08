# Lektion 7 — Prefetching

Nu ska vi introducera **prefetching**.

Prefetching betyder att routern kan **förladda routes och data innan användaren klickar på en länk**.

Det gör att navigation kan kännas nästan **omedelbar**.

---

# Normal navigation

Utan prefetching sker följande:

```
user klickar
↓
route matchas
↓
loader körs
↓
data hämtas
↓
sidan visas
```

Detta kan ibland kännas långsamt.

---

# Navigation med prefetching

Med prefetching kan processen börja tidigare:

```
user hovrar över länk
↓
router preloader route
↓
router kör loader
↓
data laddas i bakgrunden
↓
user klickar
↓
sidan visas direkt
```

Detta är en av anledningarna till att appar som GitHub, Linear och Vercel känns väldigt snabba.

---

# Använd prefetching i en Link

TanStack Router gör detta väldigt enkelt.

Öppna:

```
src/routes/dashboard.users.tsx
```

Uppdatera länkarna:

```tsx
<Link
  key={user.id}
  to="/dashboard/users/$userId"
  params={{ userId: user.id }}
  preload="intent"
>
  {user.name}
</Link>
```

---

# Vad betyder "intent"?

`preload="intent"` betyder att routern förladdar när användaren:

- hovrar över länken
- fokuserar länken
- rör vid länken på mobil

Detta är en bra balans mellan prestanda och användarupplevelse.

---

# Vad förladdas?

När en route prefetchas laddas:

1. Route-komponenten
2. Route-loadern

Det betyder att API-anrop kan starta **innan navigation sker**.

---

# När ska man använda prefetching?

Bra tillfällen:

- listor som leder till detaljsidor
- dashboard-navigation
- menyer
- interna länkar

Exempel:

```
users → user detail
projects → project page
```

---

# När bör man undvika det?

Prefetching kan vara onödigt om:

- det finns tusentals länkar
- loadern gör tunga API-anrop
- sidan sällan besöks

I dessa fall är vanlig navigation bättre.

---

# Sammanfattning

Med `preload="intent"` kan TanStack Router:

- förladda routes
- förladda data
- göra navigation snabbare

Allt detta utan extra kod.

---

# Kontrollfråga

När körs loadern om vi använder:

```tsx
preload="intent"
```

A)

Endast efter klick

B)

När användaren hovrar eller fokuserar länken

C)

Vid sidladdning

---

⬅️ **Föregående:** [Route loaders](06-loaders.md)  
➡️ **Nästa lektion:** [Router-mönster](08-router-patterns.md)