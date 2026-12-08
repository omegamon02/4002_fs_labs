# React + TypeScript + Vite

## Lab 5.2: TanStack Query server-state management

### What change I made

I integrated TanStack Query into the frontend to replace the app's manual `useEffect` data loading and custom post-create refresh callbacks. The employee directory and organization page now obtain their server data through cached queries, while create actions use mutations. This change keeps Clerk authentication and the existing API contracts in place, but makes loading, caching, and refresh behavior more consistent across both application pages.

### Tools used

I used `@tanstack/react-query` with `QueryClient`, `QueryClientProvider`, `useQuery`, `useMutation`, and query invalidation. The existing employee and organization services remain responsible for API access. Clerk's `useAuth()` hook still retrieves the session token for authenticated POST requests, so TanStack Query manages server-state coordination while Clerk continues to manage sign-in state and backend authorization.

### User experience impact

Anonymous users can continue to view all employee and organization entries, but they still see sign-in prompts instead of entry forms. Signed-in users receive consistent loading and error states, and successful submissions automatically invalidate the affected server-state caches. This refreshes the directory or organization data so newly created entries appear without navigating away or duplicating custom reload code in every form.

### Conceptual impact

This integration clarified the difference between local UI state and server state. Form field values and the current route remain component state, while employees and organization roles are cached server state managed by query keys and query functions. Mutations represent writes, and invalidating a department or organization query tells the application that related data may be stale and should be fetched again. This provides a clearer mental model of request status, cache ownership, and data consistency.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
