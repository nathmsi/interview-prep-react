/**
 * EXERCISE hard/01 — Compound components
 * Lesson: lessons/hard/01-compound-components.md
 *
 * Goal: API `<Tabs><Tabs.List>...</Tabs.List><Tabs.Panel>...</Tabs.Panel></Tabs>`
 *
 * - one active tab at a time
 * - click switches active tab
 * - Panel renders children only when active
 */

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

function TabsRoot(_props: TabsProps) {
  throw new Error("TODO");
}

function TabsList(_props: { children: ReactNode }) {
  throw new Error("TODO");
}

function TabsTrigger(_props: { id: string; children: ReactNode }) {
  throw new Error("TODO");
}

function TabsPanel(_props: { id: string; children: ReactNode }) {
  throw new Error("TODO");
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Panel: TabsPanel,
});

export { useTabsContext };
