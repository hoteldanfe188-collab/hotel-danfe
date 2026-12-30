# Hotel Danfe website

Website and admin panel for Hotel Danfe in Silgadhi, Doti, Nepal. The owner is new to coding: explain steps in plain words.

## Run and check
- `npm install`, `npm run setup` (first time only), `npm run dev`, then http://localhost:3000 and http://localhost:3000/admin
- Before you say something is finished: `npm run typecheck`, `npm test`, `npm run build`

## Where things are
- `src/app/(site)`: public pages. `src/app/admin`: admin panel. `src/components`: shared parts
- `src/app/globals.css`: the look of the public site. `src/app/admin/admin.css`: the look of the admin panel
- `src/lib/fields.ts`: every field in the admin forms. A new field for rooms, packages, places, posts, FAQs or reviews also needs a column in `src/lib/schema.ts`
- `src/lib/samples.ts`: first content of a new database. Changing it does nothing to a database that already has content
- `src/lib/auth.ts`: every admin page and action must call `requireUser()`, or `requireUser("owner")`
- `old-site`: the first version of the website, kept only to look at. Nothing uses it

## Rules
- Text, prices and photos belong in the admin panel. Don't write them into the pages
- In headings, the part after `|` is shown in italics: `Hotel | Danfe`
- `create table if not exists` doesn't change a table that exists. To add a column later, also add `alter table ... add column if not exists ...` to `schema.ts`
- This repository is public. Never commit `.env.local`, passwords, guest details or a database address

## Design
- Keep the palette at the top of `globals.css` (forest, pine, sage, mint, cream, gold), with Cormorant Garamond for headings and Outfit for text
- The admin panel has its own look: dark glass, Mukta, and coloured cards. Don't recolour it to match the website
- No emojis, no small capital labels, no glows, no colour gradients behind text, no animation that loops
- Icons come from lucide-react: thin lines, one colour
- Plain, short, factual text in sentence case. Don't invent reviews, ratings or facts about the hotel
- Room details are shown on the Rooms page, not on the landing page
- The loading screen is the hotel's name and a thin line. No flying bird
