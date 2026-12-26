# LifeDrop — Blood Donation Application (Client)

**Live URL:** https://your-client-url.vercel.app  <!-- replace after deployment -->
**Server repository:** https://github.com/your-username/blood-donation-server

## Purpose

LifeDrop is a blood donation platform for Bangladesh. It connects voluntary
donors with people who need blood: donors can register, create and manage
donation requests, respond to other people's requests, search for donors by
blood group and area, and support the organization with funds. Admins and
volunteers moderate requests from a role-based dashboard.

## Key features

- **Roles:** Admin, Donor (default), and Volunteer, enforced in the UI and on the API.
- **Registration and login** with email and password. Avatar is uploaded to imgBB;
  blood group, district, and upazila come from the Bangladesh geocode data.
  New accounts start as `donor` with status `active`. No email verification or
  password reset, as required.
- **Public pages:** home (banner, featured section, contact form, footer), pending
  donation requests, and donor search (blood group + district + upazila).
- **Private pages:** donation request details with a donate confirmation modal
  (pending -> inprogress), and a funding page with an SSLCommerz payment.
- **Dashboard** with a responsive sidebar:
  - *Donor:* welcome + 3 recent requests, My Donation Requests (pagination + status
    filter), Create Donation Request (blocked users cannot create), edit, delete
    with confirmation modal, done/cancel while in progress.
  - *Admin:* statistics cards (donors, total funding, requests) with charts,
    All Users (pagination, active/blocked filter, block/unblock, make volunteer,
    make admin in a three-dot menu), and All Blood Donation Requests with full control.
  - *Volunteer:* the same home page and request list as Admin, but can only update status.
  - *Everyone:* profile page (read-only until Edit is pressed; email never editable).
- **JWT-protected API calls:** the browser exchanges its session for a short-lived
  JWT and sends it as a Bearer token.
- **Optional tasks (all three done):**
  - Scroll-reveal animations with `framer-motion` (respects the visitor's "reduce motion" setting).
  - Download the donor search results as a PDF (`jspdf` + `jspdf-autotable`).
  - Admin/volunteer dashboard chart of donation requests with a Daily / Weekly / Monthly toggle.
- **AI blood donation chatbot** (Gemini) in the dashboard, with a medical-advice disclaimer.
- **Responsive, accessible UI** with a consistent color theme, heading, and button style.

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
| --- | --- |
| `API_URL` | Express API origin. Next.js proxies `/api/*` to it so cookies stay same-origin. |
| `NEXT_PUBLIC_IMGBB_API_KEY` | imgBB key used to upload avatars. |

No secret is committed to the repository.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`.

## npm packages used

- `next`, `react`, `react-dom` — Next.js App Router
- `tailwindcss`, `@tailwindcss/postcss`, `tw-animate-css`, `shadcn` — styling
- `@base-ui/react`, `class-variance-authority`, `cn`, `lucide-react` — UI components and icons
- `better-auth` — authentication client
- `framer-motion` — animations
- `jspdf`, `jspdf-autotable` — PDF download of search results
- `react-markdown`, `remark-gfm` — chatbot message rendering
- `typescript`, `eslint`, `eslint-config-next`, `prettier`, `prettier-plugin-tailwindcss` — tooling

## Admin access

Make a user an admin by editing the `role` field of that user in the `user`
collection to `ADMIN`.
