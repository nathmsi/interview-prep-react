# Interview Prep — React + TypeScript (strict)

React 19 + strict TypeScript exercises for technical interview preparation.

## Structure

```
lessons/{easy|medium|hard}/XX-name.md   ← read first (concepts explained step by step)
src/exercises/{easy|medium|hard}/XX-name/
  exercise.tsx                          ← your code
  exercise.test.tsx                     ← Testing Library tests
solutions/{easy|medium|hard}/           ← reference answers (after you try)
```

Full index: [lessons/README.md](./lessons/README.md).

## Commands

```bash
npm install
npm test
npm test -- src/exercises/easy/01-props-typing
npm run test:watch
npm run typecheck
npm run dev   # optional visual playground
```

## How to work

1. Start with **easy**, then **medium**, then **hard**.
2. Read the lesson in `lessons/<level>/`.
3. Open the matching folder in `src/exercises/<level>/`.
4. Implement in `exercise.tsx` without looking at `solutions/`.
5. Run tests until they pass.

## Curriculum (10 exercises)

| Level | # | Topic |
|-------|---|--------|
| **Easy** | 01 | Strict props & polymorphic `as` |
| **Easy** | 02 | Typed controlled form |
| **Medium** | 01 | `useReducer` + discriminated actions |
| **Medium** | 02 | Custom hook `useDebouncedValue` |
| **Medium** | 03 | Typed context + provider |
| **Medium** | 04 | Optimized list (`memo`, `useCallback`) |
| **Hard** | 01 | Compound components |
| **Hard** | 02 | Async fetch + loading/error states |
| **Hard** | 03 | Error boundary |
| **Hard** | 04 | Generic `useLocalStorage` hook |

Good luck.
