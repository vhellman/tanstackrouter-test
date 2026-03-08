# TanStack Router – Praktisk Guide (80%-versionen)

Den här guiden lär ut **de 20% av TanStack Router som ger 80–90% av värdet i verkliga applikationer**.

Guiden fokuserar på praktisk användning tillsammans med:

- React
- TypeScript
- TanStack Router
- Tailwind
- shadcn/ui

Målet är **inte** att täcka varje funktion i routern.

Målet är att lära ut **de mönster som faktiskt används i riktiga applikationer**.

Varje lektion kräver att du **implementerar koden själv** medan du följer instruktionerna.

---

# Vad du kommer att lära dig

När du har gått igenom guiden kommer du att förstå:

1. **TanStack Routers mentala modell**
2. Hur **route-träd och layouts** fungerar
3. **Typade URL-parametrar**
4. **Query-parametrar för URL-driven UI-state**
5. **Route loaders för datahämtning**
6. **Prefetching för snabbare navigation**

De här koncepten räcker för att bygga majoriteten av produktionsapplikationer.

---

# Exempelapplikation

Genom hela guiden bygger vi ett litet dashboard-exempel.

Routes:

```
/
dashboard
dashboard/users
dashboard/users/:userId
```

Route-träd:

```
RootLayout
  DashboardLayout
    UsersLayout
      UsersIndex
      UserDetail
```

---

# Hur du använder guiden

Varje lektion innehåller:

1. Förklaring
2. Implementationssteg
3. Kodexempel
4. Kontrollfrågor

Du förväntas **skriva koden själv**, inte bara läsa.

Det är viktigt för att verkligen förstå hur routern fungerar.

---

# Lektioner

1. Mental modell  
2. Router-setup  
3. Nästlade layouts  
4. Route-parametrar  
5. Query-parametrar  
6. Route loaders  
7. Prefetching  
8. Router-mönster  
9. När använder man vad

---

# Starta kursen

➡️ **Starta här:** [Lektion 1 – Mental modell](/docs/01-mental-model.md)