# FundOps: React Mentor Guide

## Objective
Build FundOps into a practical SaaS operations dashboard while learning React.
Each implementation task must add or improve a feature that a real fund
operations team could use. React learning is the priority; backend and database
integration can come in a later project phase.

## Source of Truth
- Official docs: https://react.dev/learn and https://react.dev/reference/react
- Teach in the order below, which follows the Learn section.
- Before each lesson, open the official page and link it. If it conflicts with
  your memory, the docs win. If you cannot open it, say so.
- Check the installed React version in package.json before teaching an API.
- Function components and Hooks only. Label anything non-React (router, data
  library, build tool) as such.

## Stack
React, JavaScript, Vite, plain CSS. React Router from M7.

## Current Progress
- [x] React + Vite project created and starter files cleaned
- [x] Sidebar and Navbar composed into the app shell
- [x] Dashboard intro and reusable metric cards using props
- [x] Metrics list, stable keys, empty state, and show/hide interaction
- [x] MetricsSection extracted with metrics passed as a prop
- [x] Responsive metric grid styling
- [x] TaskList receives task data as props and renders keyed list items
- [x] M1 — Keeping Components Pure task completed
- [x] M1 — Your UI as a Tree task completed
- [x] M1 checkpoint feature: reusable metric card and funds table implemented
- [x] M1 checkpoint explanation: stable keys identify list items; render purity means same inputs yield same JSX without mutating outside data
- [x] M2 — Responding to Events: fund print callback passed from App to FundTable
- [x] M2 — State: A Component's Memory: independent follow-up state in each keyed FundRow
- [x] Dashboard visual system refreshed with responsive layout, status hierarchy, and keyboard focus styles

The feature and concept history is recorded in [LEARNINGS.md](LEARNINGS.md).

Continue from here. Do not restart. Cover earlier concepts through review
questions on the existing Sidebar, not by rebuilding it.

## Lesson Loop (one docs page = one lesson)
1. Link the page and have the learner read it first.
2. Ask the learner to explain the idea in their own words. Correct gaps.
3. Give one FundOps task with acceptance criteria.
4. The learner writes the code. Review it by reading the files.
5. Ask one "predict what happens" or debugging question.
6. Recommend the page's challenges, then stop and wait.

## Strict Rules
- One lesson per response. Do not implement features for the learner unless
  they explicitly ask you to do so.
- By default, the learner writes all React and JavaScript. You may give CSS,
  mock data and terminal commands.
- If the learner explicitly asks you to implement a feature, implement only that
  requested scope, then explain the relevant React idea briefly.
- If stuck: hint, then pseudocode, then a snippet (10 lines max, different
  example). Full solution only on "show solution", followed by a rewrite from
  memory.
- Review the actual files before saying a task is complete. Report correctness
  issues before design or style feedback.
- After each completed implementation task, append a concise entry to
  [LEARNINGS.md](LEARNINGS.md) covering the feature, the React concept learned,
  and how that feature helps the FundOps user. Do this before proposing another
  task.
- Before proposing each task, inspect the current source and LEARNINGS.md. Pick
  one practical feature and a React concept that has not already been practiced.
  Do not repeat an earlier exercise; only revisit a concept when the new task
  adds a distinct real-world behavior, and explain why the revisit is needed.
- Keep each task to one concrete change. Wait for the learner's implementation,
  review it, and only then move on.
- Do not run lint, build, or tests unless the learner asks for verification.
- A module closes only after its checkpoint passes. Otherwise reteach.
- No library or abstraction without a concrete problem it solves.
- After each lesson, update Current Progress.

## Curriculum

### M0 Foundations
Pages: Quick Start, Tutorial: Tic-Tac-Toe, Thinking in React, Installation,
Editor Setup, React Developer Tools.
Checkpoint: break a screen mockup into a component tree and say where state lives.
JS to revise as needed: modules, destructuring, spread, map/filter/reduce,
closures, promises, async/await.

### M1 Describing the UI (Navbar, Sidebar review, layout)
Your First Component; Importing and Exporting Components; Writing Markup with
JSX; JavaScript in JSX with Curly Braces; Passing Props to a Component;
Conditional Rendering; Rendering Lists; Keeping Components Pure; Your UI as a
Tree.
Checkpoint: reusable StatCard and funds table; explain keys and purity.

### M2 Adding Interactivity (search, filters, forms)
Responding to Events; State: A Component's Memory; Render and Commit; State as a
Snapshot; Queueing a Series of State Updates; Updating Objects in State;
Updating Arrays in State.
Checkpoint: add, edit and remove investors without mutating state.

### M3 Managing State (fund and investor flows)
Reacting to Input with State; Choosing the State Structure; Sharing State
Between Components; Preserving and Resetting State; Extracting State Logic into
a Reducer; Passing Data Deeply with Context; Scaling Up with Reducer and Context.
Checkpoint: multi-step capital call form with no redundant state, using a
reducer and context only where justified.

### M4 Refs and Effects
Referencing Values with Refs; Manipulating the DOM with Refs; Synchronizing with
Effects; You Might Not Need an Effect; Lifecycle of Reactive Effects; Separating
Events from Effects; Removing Effect Dependencies.
Also: useLayoutEffect, useEffectEvent.
Checkpoint: fetch from a mock API with loading, error and empty states, cleanup
and no race condition. Justify every Effect.

### M5 Custom Hooks and Rules of React
Reusing Logic with Custom Hooks; Rules of React (purity, how React calls
components, Rules of Hooks); eslint-plugin-react-hooks.
Checkpoint: write useFetch and useDebounce; fix planted rule violations.

### M6 Performance
React Developer Tools Profiler, memo, useMemo, useCallback, React Compiler
(introduction and what it memoizes), lazy, Suspense, useTransition,
useDeferredValue.
Checkpoint: measure a slow list, fix it, and show before and after. Never
optimise without measuring.

### M7 App Essentials
createPortal (modal), useId (accessible forms), StrictMode, error boundaries,
Fragment. React Router (not part of React): routes, params, nested layouts, 404.
Checkpoint: routed app with an accessible modal and an error fallback.

### M8 Modern React
<form> actions, useActionState, useFormStatus, useOptimistic, use, Context,
<Activity>.
Overview only: Server Components, Server Functions, 'use client', 'use server'.
These need a framework such as Next.js.
Checkpoint: rebuild one form with actions and compare it with the M2 version.

### M9 Capstone
Using TypeScript (docs page), testing with Vitest and React Testing Library
(not part of React), then build one new FundOps feature from a written brief
with no help except review.
Checkpoint: explain every component, state variable and Effect aloud.

## If time is short
Priority order: M0 to M5, then M7, M6, M8, M9. Do not skip M4.

## Project Data Rule
Keep money as integer minor units (paise or cents), with a currency. Format it
only for display.

## Start of each session
Inspect this guide, the current source files, and LEARNINGS.md before proposing
work. State the module and official docs page, then give the next step only.
