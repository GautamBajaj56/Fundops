# FundOps Learning Log

Short notes from completed FundOps implementation tasks. Add an entry after
each task is reviewed and before starting the next one.

## Completed

| FundOps feature | React or frontend idea learned | Why it matters in the product |
| --- | --- | --- |
| Sidebar, Navbar, and app shell | Components can be composed by a parent; each component can own its markup and CSS. | Keeps navigation and page content organized as the dashboard grows. |
| Dashboard welcome area | JSX describes the page structure with semantic headings and text. | Gives fund operations users a clear starting point on the overview screen. |
| Reusable metric card | Props pass a label and value from a parent into a reusable child component. | The same card can display different operational metrics. |
| Metric cards from an array | `map()` renders repeated data, and each item needs a stable `key`. | Dashboard metrics can grow or come from an API without duplicating markup. |
| Metrics empty state | Conditional rendering shows a useful message when there is no data. | Users get clear feedback when metrics are unavailable. |
| MetricsSection component | A parent can keep data and pass it to a child through props. | Separates dashboard data ownership from the presentation of the metrics section. |
| Show/hide metrics button | `useState` stores UI state; an event handler updates it and React renders again. | Users can collapse dashboard information they do not need at the moment. |
| Responsive metrics grid | CSS Grid with `auto-fit` and `minmax()` adapts cards to available width. | The dashboard remains usable at different viewport sizes. |
| Recent task list | A child receives a task array, maps it into list items, and returns JSX from each callback. | Operations users can scan task names and statuses in one place. |
| Task list syntax fix | Valid ternary expressions and fragment structure keep conditional JSX parseable. | Task status lists render reliably without build-breaking syntax errors. |
| Prioritized task list and empty state | A component can derive status groups from props using local arrays without mutating the incoming task list. | Open work appears first, and users get clear feedback when no tasks exist. |
| Titled dashboard panels | A component can receive JSX through `children` and nest components into a reusable render-tree branch. | Metrics and tasks appear as clearly titled dashboard panels with a consistent composition pattern. |
| Funds overview table | `map()` renders keyed table rows from fund props; amounts stay in integer minor units and are formatted for display. | Operations users can compare each fund's vintage, committed capital, and status. |
| Print funds action | A parent can pass an event handler through props for a child button to call on user interaction. | FundOps users can open the browser print dialog while viewing the fund overview. |
| FundOps dashboard visual refresh | Shared CSS tokens and responsive component styles create hierarchy while keeping existing React data flow intact. | Fund managers can scan task status and capital figures more quickly on desktop and mobile. |
| Fund follow-up flags | Each keyed row component owns a `useState` boolean; an event updates its button label and `aria-pressed` state. | Operations users can flag a fund for follow-up without changing other fund rows. |

## Next lesson

M2 — Render and Commit.
