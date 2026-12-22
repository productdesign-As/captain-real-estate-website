# What Is Simulated

These features only look real. Each keeps its state in the visitor's browser and protects nothing.

| Feature | Today | Files (`nextjs/src/`) | Production |
| --- | --- | --- | --- |
| Broker log-in | Any email and password work. Lasts for the browser tab. | `lib/broker.ts`, `forms/LogInForm.tsx` | Real accounts, with an HTTP-only session cookie checked on the server |
| Account menu | Makes a name from the email address | `layout/AccountMenu.tsx` | Name and email from the account |
| Broker dashboard | Sent back to log-in by browser code; sample files and updates | `portal/BrokerDashboard.tsx`, `content/portal.ts` | Check on the server before rendering; files and updates from the CMS |
| Document locking | Hides the list on screen | `lib/unlock.ts`, `project/ProjectDocuments.tsx` | See below |
| Downloads | A message says no file exists | `requestDocument` in `lib/services.ts` | Short-lived signed links |
| Access pop-up | Opens documents without checking anything | `project/AccessDialog.tsx` | Same design, real registration and log-in |
| Project Admin | Edits stay in memory; a reload resets them. Public pages never change. | `app/admin/`, `components/admin/` | Replace with a CMS |
| Forms | Checked, then dropped | `lib/services.ts` | [Forms](forms.md) |

Component paths in the table are inside `nextjs/src/components/`, unless they start with `lib/`, `content/` or `app/`.

Browser storage keys, same as the prototype: `cre3-broker`, `cre3-broker-email`, `cre3-unlock-<slug>` and `cre3-admin`
(session storage); `cre3-hero` and `cre3-phero` (local storage).

## Document Locking

The intended behaviour:

1. A visitor sees the first five document names, blurred, with Register and Log In. The count shows the full number.
2. Registering for a project opens **that project's** documents.
3. Logging in to the Broker Portal opens the documents of **every** project. Logging out closes them again.
4. Past projects: no registration. The buttons are Contact Us and Log In.
5. Open lists longer than five show five and a half rows and scroll.

There is no access setting for single files; every document follows these rules.

**In production do not send file links to the page while it is locked.** The blur is only a visual effect. To decide: how
long a registration keeps documents open, and whether it should work on another device (for example through an emailed link).

## Project Admin

A desktop mock-up that shows what staff need to manage. Any CMS with the fields in [Data](data.md) can replace it. Then
delete `src/app/admin`, `src/components/admin` and `src/lib/admin-session.ts`, and point the footer's Admin Portal link to the CMS.
