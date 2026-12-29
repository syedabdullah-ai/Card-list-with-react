# Expense Cards | React

A small React expense tracker built with components, forms, hooks and local browser storage. The original card add, edit and delete workflow is retained.

## Run locally

```sh
npm ci
npm start
```

Open http://localhost:3000. Run tests with `npm test -- --watchAll=false` and produce a deployable static bundle using `npm run build`.

## Features
- Add, edit or delete expenses by title, USD amount and date.
- Proper amount/date validation and unique identifiers.
- Expense total, average and title search.
- Local persistence after refresh, with an explicit warning if storage is blocked.
- Responsive layout and keyboard-accessible form.

No account, remote database, or data submission is connected. Browser data remains local; clearing site storage removes it.
