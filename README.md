# 裝修護航 MVP Demo

Next.js + TypeScript + Tailwind CSS demo for a homeowner-side renovation advisor platform.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` or the port shown by Next.js.

## Vercel Deployment

This repository can be deployed to Vercel as a mock public demo without private environment variables.

Primary public demo routes:

- Main public demo route: `/app-demo`
- Investor / mall partner route: `/demo/mall-partner`
- Materials route: `/demo/materials`
- Service model route: `/services`
- Membership model route: `/membership`

This is a mock public demo, not a production renovation system. It does not include payment, a real AI generation engine, or production customer data handling.

Supabase environment variables are optional for the public demo routes. If `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are not configured, Supabase-backed lead/admin/report flows show setup notices or mock fallback behavior where implemented. Do not add secret keys or `service_role` keys to Vercel.

Recommended Vercel settings:

- Framework preset: `Next.js`
- Build command: `npm run build`
- Install command: `npm install`
- Output directory: leave as Vercel default for Next.js
- Environment variables: none required for the public mock demo

### Push To GitHub

Run these commands from the project root:

```bash
git status
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
git push origin mall-owner-demo-v1
git push origin demo/mall-owner-v1
```

If `origin` already exists, use:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
git push origin mall-owner-demo-v1
git push origin demo/mall-owner-v1
```

### Import Into Vercel

1. Open `https://vercel.com/new`.
2. Import the GitHub repository.
3. Confirm the framework preset is `Next.js`.
4. Keep the build command as `npm run build`.
5. Do not add Supabase or secret environment variables for the public mock demo.
6. Deploy.
7. After deployment, open `/app-demo` first for the mall-owner app demo.

## Supabase Setup

1. Create a new Supabase project at `https://supabase.com`.
2. In Supabase, open `SQL Editor`.
3. Run the SQL in `supabase/schema.sql`.
4. Create a private Storage bucket named `lead-files`.
   - Recommended MVP path: private bucket + store storage paths in `lead_files.file_url` + generate temporary signed URLs for viewing.
   - Legacy/demo rows may still contain public URLs in `lead_files.file_url`; the UI supports both.
5. For MVP uploads and signed URL previews, use the Storage policies in `supabase/schema.sql`.
   - Anonymous insert is needed because `/start` is public.
   - Anonymous select may be needed for public share-token report pages to generate signed URLs client-side.
   - This is development-only. For production, move sensitive file access behind customer/admin auth or protected server routes.
6. Create a local `.env.local` file:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Use `.env.example` as the placeholder template. Do not commit `.env.local`.

7. Restart the dev server after adding environment variables.

## Supabase Auth Admin Login

Admin pages under `/admin` are protected with Supabase Auth email/password login.

To create a demo admin user:

1. Open your Supabase project dashboard.
2. Go to `Authentication` -> `Users`.
3. Click `Add user`.
4. Enter the admin email and password.
5. Confirm/create the user.
6. Open `/login` locally.
7. Sign in with that email/password.
8. Visit `/admin`, `/admin/leads`, `/admin/reports`, `/admin/materials`, or `/admin/contractors`.

If you are not logged in, `/admin` routes redirect to `/login`. Public demo pages, `/start`, and enabled client report share links remain public for the MVP.

If you already ran an older schema, run the latest `supabase/schema.sql` again so `leads.selected_service`, `leads.selected_membership`, `leads.partner_type`, and newer report fields are added with `alter table ... add column if not exists`.

## Route Security Overview

Protected by Supabase Auth:

- `/admin`
- `/admin/leads`
- `/admin/reports`
- `/admin/materials`
- `/admin/contractors`

Public MVP routes:

- `/`
- `/demo/*`
- `/start`
- `/login`
- `/reports/share/{share_token}` only when the report has sharing enabled

MVP/admin preview route:

- `/reports/{reportId}` shows a clear preview warning and should not be used as the customer sharing route.

## Test Lead Submission

1. Open `/start`.
2. Fill in the renovation assessment form.
3. Select JPG, PNG, or PDF files in the upload cards. Each file must be 10MB or smaller.
4. Submit the form.
5. Open `/admin/leads`.
6. The submitted lead should appear at the top of the lead table. Uploaded files should show as clickable `查看文件` links via temporary signed URLs when bucket permissions allow it.

If Supabase environment variables are missing or the fetch fails, `/admin/leads` falls back to mock demo data and shows a notice.

## Private Lead File Storage

New `/start` uploads are saved to the `lead-files` bucket using this path format:

```text
leads/{lead_id}/{file_type}/{timestamp}-{safe_file_name}
```

The storage path is saved in `lead_files.file_url`. Despite the column name, this field now means either:

- a legacy public URL from earlier demo data, or
- a private Supabase Storage path for new uploads.

The UI checks the value:

- Public URL: opens it directly.
- Private path: calls Supabase Storage `createSignedUrl` and opens the temporary signed URL.
- Signing fails: shows `文件已儲存於私有空間，請聯絡顧問查看。`

Signed URLs currently expire after 1 hour.

## Test Consultant Report Draft Saving

After running the latest `supabase/schema.sql`:

1. Submit a lead from `/start`.
2. Open `/admin/reports`.
3. Select the real lead from the lead selector.
4. Edit the report builder fields.
5. Click `儲存草稿`, `標記為待顧問審核`, or `標記為可發送客戶`.
6. Refresh `/admin/reports`.
7. Select the same lead and confirm the saved report reloads.

If Supabase is missing, RLS blocks access, or no real leads exist, `/admin/reports` falls back to mock demo data and reports are not saved.

## Current Pricing Model

The active MVP pricing model is:

- `Free`: AI design exploration only. Free does not include quotation.
- `Plus`: membership tier for HD output, detail edits, saved schemes, and basic preliminary estimate.
- `Pro`: high-usage membership tier for more AI design credits, sharing quota, and referral use cases.
- `AI credits`: optional per-use credit packs for extra generation, detail edits, or HD output.
- `實地度尺與方案可行性確認`: the only one-time service outside membership.
- `平台工程管理及保障服務費`: charged if a customer later enters platform-managed renovation work.
- `源頭材料供應鏈服務`: source-material and supply-chain service value.
- `驗收、保養、維修長尾收入`: inspection, home passport, warranty, maintenance, and repair follow-up.

Formal quotation only happens after on-site measurement and feasibility confirmation. Old consultant report package keys may exist in historical demo data only and should be treated as deprecated compatibility labels.

## View Saved Client Reports

After saving a consultant report in `/admin/reports`, a raw admin preview remains available at:

```text
/reports/{reportId}
```

This route is an MVP/admin preview route and should not be used as the customer sharing route.

## Client Report Share Links

Client sharing uses an unguessable `share_token` instead of exposing raw report IDs.

1. Open `/admin/reports`.
2. Select a lead and save the consultant report.
3. Click `啟用客戶分享`.
4. Copy the generated `/reports/share/{share_token}` link.
5. Open the share link to view the client-facing report.
6. Click `停用客戶分享` to make the share link show a disabled/not-found message.

Existing saved reports are not automatically exposed. A report only appears on the public share route when:

```text
share_enabled = true
share_token is not null
```

If a saved report has no `share_token`, the app generates one when the admin saves the report or enables sharing.

## Manual Site Measurement Payment Workflow

There is no Stripe or payment API in this MVP. Site measurement and feasibility confirmation fees are tracked manually:

1. Customer submits renovation details at `/start`.
2. Admin logs in and opens `/admin/reports`.
3. Admin creates or loads the advisor report draft for internal follow-up.
4. Admin sets the manual payment fields:
   - payment status: `未付款`, `等待確認`, `已付款`, `免費樣本`, or `已退款`
   - payment amount in HKD
   - payment method: FPS, PayMe, Bank Transfer, Cash, or Other
   - internal payment note
5. Customer pays manually by FPS, PayMe, bank transfer, cash, or another offline method.
6. Admin marks the site measurement / feasibility confirmation service as `已付款` or `免費樣本`.
7. Admin enables the client share link.

If sharing is enabled while payment status is `未付款`, the app warns the admin but does not block sharing in the MVP.

Client-facing share pages never show the internal payment note, method, or amount. They only show a subtle public badge for `免費樣本` or `已付款`.

## MVP Testing Checklist

1. Open `/start`.
2. Submit a lead with required fields.
3. Upload a PDF or JPG/PNG file under 10MB.
4. Log in at `/login` with a Supabase Auth admin user.
5. Open `/admin/leads` and confirm the lead appears.
6. Open the uploaded file from `/admin/leads` using `查看文件`.
7. Open `/admin/reports`.
8. Select the lead and save a report draft.
9. Enable customer sharing.
10. Open the generated `/reports/share/{share_token}` link.
11. Use `列印 / 下載 PDF` on the report page.
12. Disable sharing and confirm the same share link shows the disabled/not-found message.

Optional site-measurement service flow:

1. Open `/services`.
2. Select `預約實地度尺`.
3. Confirm `/start?service=site-measurement` shows `實地度尺與方案可行性確認`.
4. Submit the lead and confirm `/admin/leads` and `/admin/reports` show the selected service.

Optional membership-intent flow:

1. Open `/membership`.
2. Select `Plus` or `Pro`, or use the 地產中介合作 CTA.
3. Confirm `/start?membership=plus`, `/start?membership=pro`, or `/start?membership=pro&partner=agent` shows the selected membership summary.
4. Submit the lead and confirm `/admin/leads`, `/admin/reports`, and `/admin` show the selected membership or partner intent.
5. Direct `/start` still works without a selected service or membership intent.

## Privacy Warning

`/start` collects homeowner lead data such as name, phone, email, property location, renovation needs, and uploaded documents.

Use only:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

Never expose a Supabase `service_role` key or any secret key in client-side code.

The anonymous select/update policies in `supabase/schema.sql` are development-only so `/admin/leads` and demo data can be read with the anon key during MVP testing. Do not deploy public lead policies with real customer data. Before collecting real customer data publicly, remove development-only anonymous read policies and add stricter authenticated RLS or protected server routes.

For consultant reports, public anonymous select should only apply to rows where `share_enabled = true` and `share_token is not null`. Do not keep unrestricted anonymous select on `consultant_reports` in production.

Real customer documents should not be publicly exposed. A public `lead-files` bucket is only acceptable for legacy/local demo testing with dummy files. New uploads should use a private bucket and private storage paths. Before production, generate signed URLs only for authenticated admins/customers or from protected server routes.

Public report routes under `/reports/{reportId}` are MVP/demo only. Before using them with real customer data, add protected access, share tokens, or admin/customer auth so reports cannot be opened by guessing or sharing raw IDs.

Share-token links plus signed file URLs are safer than raw report IDs and public file URLs, but they are not a replacement for customer login if reports contain highly sensitive documents. For production, consider expiring share tokens, revocation audit logs, customer authentication, and server-generated signed document URLs.

The current admin login is basic route protection for the MVP. Before production, add role-based admin authorization, remove development-only anonymous select/update RLS policies, and move sensitive admin reads/writes behind protected server routes or stricter authenticated RLS.

## Production Readiness Notes

Before public production with real customer data:

- Replace MVP admin access with role-based admin authorization.
- Remove development-only anonymous lead select policies.
- Keep public consultant report select limited to `share_enabled = true` and non-null `share_token`, or move report access behind customer auth.
- Use a private `lead-files` bucket.
- Generate signed file URLs only for authenticated admins/customers or from protected server routes.
- Add stricter RLS for leads, lead files, consultant reports, and Storage objects.
- Consider expiring share links, share revocation logs, and customer identity checks.
- Never expose a Supabase `service_role` key in frontend code.
- Review privacy wording and data retention before accepting real documents.

## Notes

- Basic Supabase Auth protects admin pages.
- No payment is added.
- Manual payment status tracking is included; no Stripe or payment API is added.
- No real AI API is added.
- No full backend API is added.
- The current Supabase select RLS policies in `schema.sql` are intentionally permissive for MVP demo testing with the anon key. Tighten them before production.
