# Full-Stack Résumé Portfolio

![A résumé with a contact API · React + Express + Supabase](docs/cover.svg)

A two-column portfolio where visitors can review experience, browse engineering projects, download a résumé and send a message. The React client talks to an Express API that can save submissions to Supabase.

**[Portfolio layout](client/src/App.jsx) · [Project cards](client/src/components/Projects.jsx) · [Contact form](client/src/components/ContactForm.jsx) · [API](server/src/index.js)**

## Explore the portfolio

The [sidebar](client/src/components/Sidebar.jsx) links to the [résumé PDF](client/public/resume.pdf). The main column covers skills, experience and project write-ups on serverless execution, railway object detection and distributed state synchronization.

The contact form is a good place to trace the full stack. React sends JSON to `POST /api/contact`, [Express validates the fields](server/src/routes/contact.js), and the [database client](server/src/config/supabase.js) determines whether submissions are saved.

## Run locally without a database

Use Node.js 22 and npm. From the repository root, install the dependencies and start the API.

```sh
npm ci --prefix server
npm ci --prefix client
npm run dev:server
```

In a second terminal at the root, run `npm run dev:client`. Visit [localhost:5173](http://localhost:5173). [Vite](client/vite.config.js) forwards `/api` requests to port 5000. Check [the health endpoint](http://localhost:5000/api/health) if the form cannot reach Express.

> [!NOTE]
> Without Supabase settings the site stays available and the form returns HTTP 503. It keeps unsent text in the form.

## Test the contact API

The form expects a name of 2–100 characters, a valid email, an optional subject of up to 150 characters and a message of 10–2,000 characters.

```json
{
  "name": "Sam Lee",
  "email": "sam@example.com",
  "subject": "Project walkthrough",
  "message": "Could you share more about the portfolio project?"
}
```

The API returns HTTP 400 for validation errors, 200 for an accepted submission and 502 for a rejected insert, 503 for missing configuration and 500 for an unexpected failure.

<details>
<summary>Enable Supabase storage</summary>

Create a contacts table in a test project.

```sql
create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name varchar(100) not null,
  email varchar(255) not null,
  subject varchar(150) default 'Portfolio Contact Form Submission',
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.contacts enable row level security;
```

Set `SUPABASE_URL` and a backend-only `SUPABASE_SECRET_KEY` in the server environment. Never put this key in Vite. Alternatively, `SUPABASE_ANON_KEY` requires an insert policy on the table. Keep reads private. Restart Express after configuration. The health endpoint reports whether a client is configured. Only a successful insert confirms storage.

</details>

## Deploy together

Run `npm run build` from the root to install both packages and build `client/dist`. Then run `npm start`. Express serves the static client and API on the same port. [render.yaml](render.yaml) defines the deployment commands and environment settings.
