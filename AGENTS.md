<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Each calculator is its own route (`/maliyet`, `/menzil`, `/sarj-suresi`) with its own `head()` via `src/lib/seo.ts`, so every tool has unique SEO metadata.
- All calculation math lives in pure functions in `src/lib/ev-calc.ts` with tests in `src/lib/ev-calc.test.ts` (`bunx vitest run`); UI components only parse input and render.
- Calculator inputs are kept as strings and parsed with `readField` so users can type Turkish decimals ("6,5") and see per-field errors.
- Default prices and consumption figures are example assumptions; never label them as live or current data.
- The tool list in `src/lib/tools.ts` drives the header, footer, homepage and "other tools" links; add or rename tools there only.
- Header, `<main>` and footer are rendered once in `src/routes/__root.tsx`; routes render only their content.
- No backend, auth or database: the site is a static, client-side calculator.
