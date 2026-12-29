# Dnetwrokgrow Admin Panel

Admin panel built with Vite, React (JavaScript), Tailwind CSS v4, `lucide-react`, `motion`, `react-router-dom`, `react-hook-form`, `recharts`, and `@tiptap/react`.

## Folder Structure

```text
src/
  Router.jsx                      All routes
  index.css                       Tailwind CSS v4 @theme colors
  Validator/formValidator.js      Shared react-hook-form validation rules
  component/
    layout/                       AuthLayout, AdminLayout, Sidebar, Header
    reusableComponent/            Button, Input, Table, Modal, Calender, Charts, etc.
  data/
    shared/                       appData.js, usersData.js, plansData.js
    <pageName>/                   <pageName>Data.js
  pages/
    <pageName>/                   Page components
```

## How One Page Works

`data (src/data/<pageName>/)` → `page (src/pages/<pageName>/)` → `reusable components (src/component/reusableComponent/)`

Each page imports its data from `src/data/`, manages local state / `react-hook-form`, and passes props to reusable components.

## How to Change a Color

Edit the `@theme` block in `src/index.css` (e.g. `--color-primary`, `--color-primary-dark`, `--color-secondary`, `--color-page`).

## How to Change Data

- **Shared Users & Plans:** Edit `src/data/shared/usersData.js` and `src/data/shared/plansData.js`.
- **Page Data:** Edit `src/data/<pageName>/<pageName>Data.js`.

## How to Add a Page

1. Create `src/data/myPage/myPageData.js` and `src/pages/myPage/MyPage.jsx` wrapped in `<PageTransition>`.
2. Add the route to `ROUTES` (and `SIDEBAR_MENU` if needed) in `src/data/shared/appData.js`.
3. Register `<Route path={ROUTES.MY_PAGE} element={<MyPage />} />` inside `AdminLayout` in `src/Router.jsx`.
