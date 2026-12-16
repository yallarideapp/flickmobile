# Flick project workflow

## Cloudflare/live invariants

- The user authorized uploading the source and publishing the updated static
  storefront on GitHub Pages. Publish `dist/demo` through the Pages workflow.
  Cloudflare backend deployment/resources remain unapproved; keep that backend
  in local preparation/testing until the user authorizes the production phase.
- Read `CONTEXT.md`, `Cloudflare-guide.md`, and `src/RECOVERY.md` before backend work.
- The original exported `index.html` is a preserved portable demo. Edit recovered
  application source in `src/`, pure shared rules in `shared/`, server in `server/`.
  Run the build; do not hand-edit `dist/` or vendor runtime segments.
- Live startup must never fall back to browser/demo inventory or customer data.
  D1 owns stock, content, orders, repairs, authentication and rate limits; KV owns
  uploaded media only. Public responses must omit hidden products/private counts.
- Keep integer-fils server pricing, atomic stock/idempotency and optimistic
  revisions. Archiving/cancelling an order does not restore its consumed stock.
- Runtime secrets are owner-entered; never commit or expose them. AUTH_PEPPER
  must remain stable after admin setup. Keep ordering/indexing disabled in seed.
- Tests use disposable local D1/KV and fake providers. `npm run preview:local`
  refuses real secret files and loses data on exit. Never use production to test.
- Keep bilingual routes, unknown versus zero battery/stock semantics, curated
  hero/offer categories, and the removal of WhatsApp ordering. The homepage
  category browser includes every configured category.
- Legal pages: Privacy Policy and Terms live in `shared/legal.js` (one source for
  the storefront and the server pages). The footer shows links plus the trademark
  notice (Apple, Samsung, Huawei plus any catalog brand). Orders and repair
  requests need the consent checkbox; the server refuses them without
  `consent: true` (`consent-required`). Never invent warranty periods, return
  days or delivery times; the shop must review the texts before launch.
- Admin tools in `src/admin-extras.js`: Categories and Website texts tabs (saved
  as `content.categories` / `content.texts`, applied on render; the server keeps
  texts as plain text per language), Excel (CSV) export of orders and repairs.
  Availability is edited only inside the device editor, per option; the device
  list has no stock toggle. Live admin refreshes orders
  and repairs every 15 seconds. The campaign section closes the home page.
- Banner devices tab is the only banner control (the device list and editor no
  longer set it). `content.heroSlots` (one per home category) is Automatic (first
  device in the category),
  a chosen device, or an uploaded picture with a caption and optional device
  link. Pictures upload like product photos; a deleted device falls back to
  Automatic on the server.
- Link preview image is `assets/share.jpg`; rebuild it with
  `node scripts/make-share-image.mjs` after changing the banner, then bump `?v=`
  in the og:image tag in `src/shell.html`.
- Form fields (input, select, textarea) must be at least 16px on phones: iPhone
  Safari zooms the whole page in on a smaller field and stays zoomed, which cuts
  the header logo and pushes the bottom bar off screen. The rule at the end of
  `src/styles.css` (`pointer: coarse` or under 768px) covers every field; do not
  remove it or add `maximum-scale` to the viewport tag instead.
- Device pictures on the site are the cut-outs in `assets/products/cut/<device>.webp`
  (`src/app-core.js` → `eE`). After changing a sprite sheet in `assets/products/`,
  run `python3 scripts/cut-product-images.py`. Never point the site back at the
  whole sprites: they are 14 MB and made pages stutter.
- Every device has its own link-preview picture (1200×630, no prices), drawn by
  `src/share-card.js` (`window.FlickShareCard.render`). Catalog devices:
  `assets/share/devices/<id>-<lang>.jpg`, listed with their signature in
  `shared/share-cards.js`; after adding or changing a device in `server/seed.json`
  run `npm run build && npm run cards && npm run build` (a test fails until you do).
  Live admin: every save draws and uploads cards for devices added or changed
  there (`uploadImages` in `src/live-adapter.js`, stored as `product.shareImage`
  with the signature from `shared/share.js`); a device that no longer matches its
  card shares its photo until the next save. The demo gets a share page per
  catalog device at `p/<id>/` and `en/p/<id>/` (# addresses are invisible to link
  previews); the live Worker sets the tags on `/<lang>/p/<id>`. "Share" button:
  `src/device-share.js`.
- Device search goes through `flickSearchMatch` (header dialog and devices page).
- Side menu (`FlickSideMenu` in `src/admin-extras.js`) lists every page; add new
  pages there as well as in the footer.
- Motion lives in `src/hero-intro.js`. Keep it transform/opacity only, respect
  reduced motion, and make sure nothing stays hidden if a script fails (the
  splash only shows when its inline script adds `html.flick-splashing`).
- Add migrations for schema changes. A Worker rollback does not undo a migration.

The user expects each requested Flick update to be saved in both places:

- The local Flick project folder on the user's Mac.
- The GitHub repository `yallarideapp/flickmobile`.

For future updates:

- Prefer working from the local Mac project so its files are saved directly.
- Preserve existing local changes. Do not reset or overwrite unrelated work.
- Commit the source files, assets, and tests needed for the requested update,
  then push the completed changes to GitHub.
- Stage only files belonging to the requested update; do not publish unrelated
  local work.
- The one-time Mac setup is `scripts/Setup-Flick-Mac.command`. Once installed,
  its background updater pulls GitHub changes into a clean Mac `main` checkout.
  Local coding changes still need to be committed and pushed when complete.
- A completed local update can be synchronized with the installed
  `FlickSync/flick-sync.sh` helper using `--directory` and `--sync`; it preserves
  local edits and refuses non-fast-forward operations.
- If the Mac setup script changes, rebuild `downloads/Flick-Mac-Sync.zip` and
  verify its executable matches `scripts/Setup-Flick-Mac.command`.
- Verify the local project and GitHub contain the update before reporting that
  both copies are saved.
- A cloud workspace is a separate copy, not the user's Mac folder. If Mac access
  is unavailable, finish the authorized GitHub work and report Mac synchronization
  as pending. A ZIP download is not automatic synchronization of the Mac folder.
