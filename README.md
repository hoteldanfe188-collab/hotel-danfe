# Hotel Danfe website

The website for Hotel Danfe in Silgadhi, Doti: public pages for guests, and a private admin panel at `/admin`.

| For guests | For the hotel |
| --- | --- |
| Landing page, rooms, packages, Explore Doti, dining and events, gallery, blog, about, FAQs, contact | Dashboard with movable cards |
| Send an enquiry for a room, a package or a question | See each query, change its status, add notes, download them as CSV |
| Privacy, terms and cancellation pages | Add, edit, hide and delete rooms, packages, places, blogs, photos, FAQs and reviews |
| | Edit contact details, all landing page text, page headers, favicon, meta titles, descriptions and image alt text |

Guests send enquiries only. There is no online booking or payment yet.

## Running it on your own computer

1. Install [Node.js](https://nodejs.org), version 22 or newer (choose the one marked LTS).
2. Unzip the project. In VS Code, choose **File**, **Open Folder**, and pick the folder that contains `package.json`.
3. Choose **Terminal**, **New Terminal**, and run these one at a time:

   ```
   npm install
   npm run setup
   npm run dev
   ```

   `npm run setup` asks for the email and password you want for the admin panel.
4. Open <http://localhost:3000> for the website and <http://localhost:3000/admin> for the admin panel.

To stop the website, press Ctrl and C in the terminal. To start it again, only `npm run dev` is needed.

Everything you change in the admin panel is kept in a folder named `.data` on your computer. It is not part of the code, so
it is not uploaded to GitHub.

## Filling in the real hotel details

You don't need to change any code. Sign in at `/admin` and follow the **Before you go live** card. It lists what is left:
sample text, the reviews to confirm and the stock photos. While any remain, search engines are asked not to list the site.
Your first own photo in a room, package or place takes the place of its stock photo.

## Putting it online

The site needs a host that runs Node.js apps and a Postgres database. Set the names from `.env.example` on the host.
Build with `npm run build` and start with `npm start`. Tables are created on the first visit.

- Never write a password or the database address in a file in this repository, because it is public.
- Turn on daily backups at the database provider, since queries, text and photos are stored there.
- Use https. Most hosts do this for you.
- The limits on repeated form use rely on the visitor address that the host passes on in `X-Forwarded-For`.

## Emails

The first version sent emails from the visitor's browser with EmailJS. This one saves every query first, and sends emails from
the server once `SMTP_URL` and `MAIL_FROM` are set. Choose who gets alerts in **Site content**, **Email alerts**.
Without them everything else still works, and new queries show in the admin panel.

## Forgotten password

- With email set up, use **Forgotten password** on the sign-in page.
- An owner can make a password link for anyone in **Team**.
- Otherwise, stop the site if it uses the local `.data` folder, then run `npm run reset-link -- name@example.com`
  with the same settings as the site. It prints a link that works once, for one hour.

## For developers

Next.js (App Router) and Postgres. Without `DATABASE_URL`, development uses PGlite, a Postgres that runs inside Node.

- `src/lib/fields.ts`: every field in the admin forms. A new field also needs a column in `src/lib/schema.ts`.
- `src/lib/samples.ts`: the text a new site starts with.
- `src/lib/auth.ts`: accounts. Every admin page and action must call `requireUser()`, or `requireUser("owner")`.
- `old-site`: the first version of the website, kept only to look at.
- `CLAUDE.md`: what Claude Code reads first in this folder.
- `src/app/(site)`: public pages. `src/app/admin`: admin panel.
- Checks: `npm run typecheck`, `npm test`, `npm run build`.
