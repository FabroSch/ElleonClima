<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All visitor-facing copy, contact data, service areas, FAQs and gallery items live in `src/content/site.ts`; components only render it. Why: the owner must be able to edit content in one place.
- Empty values in `src/content/site.ts` (phone, email, areas, logo) hide or neutralise their UI; never fill them with invented data. Why: the owner forbids invented business facts.
- Brand colours are tokens in `src/styles.css` (`navy`, `brand`, `cyan`, `gold`); components use those classes, never hex values. Why: one source for the palette.
- The header logo renders through `src/components/site/BrandMark.tsx`; the lion animation lives there and must respect `prefers-reduced-motion`. Why: the wordmark stays static and the symbol is the only animated part.
- Quote-request routing is the pure function in `src/lib/quote.ts`, covered by `src/test/quote.test.ts`. Why: the form has no backend and must stay honest when no channel is configured.
