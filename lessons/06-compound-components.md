# Lesson 06 — Compound components

## Why it matters in interviews

Compound components (`<Select><Select.Option /></Select>`) give **flexible APIs** without prop explosion. Used in Radix, Reach UI, design systems.

## Pattern

Shared state via context; subcomponents read/write it:

```tsx
<Tabs defaultActiveId="home">
  <Tabs.List>
    <Tabs.Trigger id="home">Home</Tabs.Trigger>
    <Tabs.Trigger id="settings">Settings</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Panel id="home">...</Tabs.Panel>
  <Tabs.Panel id="settings">...</Tabs.Panel>
</Tabs>
```

## Attach subcomponents

```tsx
function TabsRoot(props: TabsProps) { ... }
function TabsList(props) { ... }

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Panel: TabsPanel,
});
```

## Conditional rendering

Only render active panel — don't hide with CSS alone (keeps DOM light, matches test expectations).

## Common interview questions

- "Implement tabs with compound components."
- "Alternative to compound components?" (render props, configuration array)
- "How share state between siblings without lifting everything to parent props?"

## Pitfalls

- Subcomponents used outside root — guard with context check + clear error.
- Missing `role="tablist"` / `role="tab"` for accessibility (bonus points in interviews).

## Before the exercise

Build `Tabs`, `Tabs.List`, `Tabs.Trigger`, `Tabs.Panel` with one active tab.
