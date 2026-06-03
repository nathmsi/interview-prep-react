# Lesson 01 — Compound components

> **Level:** Hard  
> **Exercise:** `src/exercises/hard/01-compound-components/`

## What you will learn

- Flexible API: `<Tabs><Tabs.List>…</Tabs.List></Tabs>`
- Share state via **private internal** Context
- Composition pattern (Radix / Reach UI style)

---

## The basics

### Rigid API problem

```tsx
<Tabs tabs={[{ label, content }]} />  // everything in props — inflexible
```

### Compound API

```tsx
<Tabs defaultValue="a">
  <Tabs.List>
    <Tabs.Trigger value="a">A</Tabs.Trigger>
    <Tabs.Trigger value="b">B</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Panel value="a">Content A</Tabs.Panel>
  <Tabs.Panel value="b">Content B</Tabs.Panel>
</Tabs>
```

### Internal context (not exported)

```tsx
type TabsContextValue = {
  value: string;
  setValue: (v: string) => void;
};

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("Tabs.* must be inside <Tabs>");
  return ctx;
}
```

Only `Tabs` subcomponents use this context — not the app.

### Attach subcomponents

```tsx
function Tabs({ children, defaultValue }: TabsProps) {
  const [value, setValue] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ value, setValue }}>
      {children}
    </TabsContext.Provider>
  );
}

Tabs.List = TabsList;
Tabs.Trigger = TabsTrigger;
Tabs.Panel = TabsPanel;
```

---

## In interviews

- “Compound vs render props?” → Compound = JSX structure; render props = `(data) => JSX`
- Mention `role` / `aria-selected` for accessibility bonus

---

## Pitfalls

- Exporting internal context — breaks encapsulation
- `Trigger` without `value` — inconsistent state

---

## Do the exercise

Compound `Tabs` → `src/exercises/hard/01-compound-components/`.
