# A Little World Made Just for wifeeee

A romantic, responsive React + Vite + TypeScript experience for Samiya, created with love by Tuhin your hubbyyyy. The opening, letters, bouquet, memory garden, gallery, promises, final surprise, optional synthesized music, and private admin dashboard are implemented.

## Run locally

```sh
npm install
npm run dev
```

The Vite server listens on `0.0.0.0:5173`. `npm run build` creates the production output in `dist`; `npm run preview` serves it. The public website works without backend configuration and uses the supplied, clearly marked placeholder memories and illustrations. No real memories, dates, or photographs are invented.

## Private admin and persistent publishing

1. The isolated backend schema has been applied to the connected active Supabase project (`sbunyxmlttpxjoxctnxc`). The project named `for-samee-my-love` was reported inactive and was not restored or changed.
2. The site includes that project's public URL and publishable key as defaults; no secret/service-role key is bundled. To use another project, copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to its URL and **publishable/anon** key. These values are public by design; never put a service-role/secret key in a `VITE_` variable.
3. `supabase/schema.sql` is the reproducible migration. It creates isolated `samiya_little_world*` tables and storage buckets, with row-level security. Public visitors can read only published content. Drafts and admin access are owner-only.
4. Create your own account in Supabase Authentication (Users → Add user), then copy its UUID and run the commented `insert into public.samiya_little_world_admins(user_id)...` statement from `supabase/schema.sql`. No public signup is provided by this website. Existing accounts without an allowlisted UUID cannot access admin functions.
5. Visit `/admin`, sign in with that account, edit, upload photos, preview, save a private draft, and publish. Draft uploads are private; publishing copies photos into the public bucket. Text drafts remain private until publishing.
6. Add the same two `VITE_` variables to Vercel and redeploy. The SPA rewrite in `vercel.json` supports `/admin` directly. Set your production URL as an allowed redirect in Supabase Authentication if you use password recovery.

## Editing

- Website & letters: every public text field and both letters.
- Memory garden: add, edit, delete, dates, descriptions, notes, photos, and rose/tulip/daisy selection. The special future-memory flower is editable separately.
- Photo gallery: upload/replace/delete photos and edit captions, descriptions, and dates. Uploads support JPG, PNG, WebP, and GIF up to 8 MB.
- Little messages: rose messages, compliments, and promises.
- Preview: see draft changes without publishing. Save draft and Publish are separate actions.

## Accessibility & assets

Keyboard-accessible buttons, focus-trapped dialogs, Escape/arrow navigation for the gallery, reduced-motion support, local fonts, optimized WebP assets, and mobile-first layouts are included. Music is generated softly in-browser and starts only after interaction; it can be muted. The bouquet and garden art are generated visuals, not photos of the couple. The gallery uses original placeholder illustrations until personal photos are uploaded.

## Tests

```sh
npm test
npm run build
```
