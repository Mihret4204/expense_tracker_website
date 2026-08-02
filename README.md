# BirrFlow

BirrFlow is a responsive personal finance UI rebuilt with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Structure

- `src/app` — App Router pages
- `src/components` — reusable application UI
- `src/lib` — shared data and formatting helpers

The prototype intentionally keeps transaction data in the client for parity with the original static application. The form, filtering, deletion, export, mobile navigation, validation, and loading feedback are all interactive UI behavior.
