# Interview Prep — React + TypeScript (strict)

React 19 + strict TypeScript exercises for technical interviews.

## Structure

```
lessons/XX-name.md      ← read this first
src/exercises/XX-name/
  exercise.tsx          ← your component / hook here
  exercise.test.tsx     ← Testing Library tests
solutions/              ← reference answers (after you try)
```

See [lessons/README.md](./lessons/README.md) for the full index.

## Commands

```bash
npm install
npm test
npm test -- src/exercises/01-props-typing
npm run test:watch
npm run typecheck
npm run dev   # optional visual playground
```

## How to work

1. Read the lesson in `lessons/` (start with `01-props-typing.md`).
2. Open the matching exercise folder.
3. Implement in `exercise.tsx` until tests pass.
4. Ask me for a review: "review React exercise 04" or paste your code.

## Curriculum (10 exercises)

| # | Topic |
|---|--------|
| 01 | Strict props & polymorphism |
| 02 | Typed controlled form |
| 03 | `useReducer` + discriminated actions |
| 04 | Custom hook `useDebouncedValue` |
| 05 | Typed context + provider |
| 06 | Compound components |
| 07 | Optimized list (`memo`, stable keys) |
| 08 | Async fetch + loading/error states |
| 09 | Error boundary |
| 10 | Generic `useLocalStorage` hook |

Good luck.
