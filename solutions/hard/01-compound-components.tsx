import { createContext, useContext, useState, type ReactNode } from "react";

type TabsContextValue = {
  activeId: string;
  setActiveId: (id: string) => void;
};

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("Tabs compound components must be used within Tabs");
  return ctx;
}

export type TabsProps = {
  defaultActiveId: string;
  children: ReactNode;
};

function TabsRoot({ defaultActiveId, children }: TabsProps) {
  const [activeId, setActiveId] = useState(defaultActiveId);
  return (
    <TabsContext.Provider value={{ activeId, setActiveId }}>{children}</TabsContext.Provider>
  );
}

function TabsList({ children }: { children: ReactNode }) {
  return <div role="tablist">{children}</div>;
}

function TabsTrigger({ id, children }: { id: string; children: ReactNode }) {
  const { activeId, setActiveId } = useTabsContext();
  return (
    <button type="button" role="tab" aria-selected={activeId === id} onClick={() => setActiveId(id)}>
      {children}
    </button>
  );
}

function TabsPanel({ id, children }: { id: string; children: ReactNode }) {
  const { activeId } = useTabsContext();
  if (activeId !== id) return null;
  return <div role="tabpanel">{children}</div>;
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Panel: TabsPanel,
});

export { useTabsContext };
