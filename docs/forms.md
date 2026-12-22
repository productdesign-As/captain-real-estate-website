# Forms

Nothing is sent or stored today. Every submission goes through `nextjs/src/lib/services.ts`; replace the function bodies
there and keep what they return (`{ ok, message }`). The rules live in `nextjs/src/lib/validation.ts`.
**Run the same checks again on the server.**

## How Every Form Behaves

- Checks run on submit. Each wrong field gets a message under it, a summary appears above the form ("3 fields need
  attention."), and focus moves to the first problem.
- A field's message disappears as soon as the field is right.
- Values are trimmed. An email needs the shape `name@domain.xx`.
- Labels of required fields end in `*`, except on the log-in forms.
- Accessibility: errors use `aria-invalid` and `aria-describedby`, the summary is `role="alert"`, the confirmation is
  `role="status"`.

### To Add When You Connect Them

- A **server error state**. It is not designed. For now a failed result (`ok: false`) shows its message in the summary.
- The **real success messages**. The current ones say the prototype is not connected.
- Spam protection and rate limiting.
- A record of consent: the wording shown, date and time, and the page.

## 1. Contact

Homepage, `#contact`. Component: `ContactForm`. Service: `sendContactInquiry`.

| Field | Name | Type | Required | Message |
| --- | --- | --- | --- | --- |
| First Name | `first` | text | Yes | Enter your first name. |
| Last Name | `last` | text | Yes | Enter your last name. |
| Company | `company` | text | No | |
| Email | `email` | email | Yes | Enter a full email address, like name@company.ca. |
| Phone | `phone` | tel | No | |
| I'm Interested In | `interest` | select | No | |
| Tell Us About Your Project | `project` | textarea | No | |
| Consent | `consent` | checkbox | Yes | Tick this box so we can reply to your inquiry. |

Options for "I'm Interested In": Pre-Construction Sales & Marketing, Land Acquisition, Land Sales, Other.

**Where it should go:** to be confirmed by Captain (inbox, CRM or both).

## 2. Project Registration

Used twice with the same fields: the form on each project page (`ProjectRegistration`) and the access pop-up's Register
tab (`AccessDialog`). Service: `registerForProject`. Past projects have no registration.

| Field | Name | Type | Required | Message |
| --- | --- | --- | --- | --- |
| First Name | `first` | text | Yes | Enter your first name. |
| Last Name | `last` | text | Yes | Enter your last name. |
| Email | `email` | email | Yes | Enter a full email address, like name@company.ca. |
| Phone | `phone` | tel | No | |
| Which Best Describes You? | `who` | radio: `broker`, `buyer` | Yes | Choose whether you are a broker or a buyer. |
| Consent | `consent` | checkbox | Yes | Tick this box so the sales team can reply. |

The submission also carries `projectSlug`.

- Button: "Register Now", or "Register for Updates" for Coming Soon projects. In the pop-up: "Register and Open Documents".
- On success the project's documents open. See [What Is Simulated](simulated-features.md#document-locking).
- "I am a broker seeking portal access" does not create an account. How a broker gets approved is still to be defined.

**Where it should go:** to be confirmed by Captain (the project's sales team, CRM or both).

## 3. Broker Log-In

`/broker-portal` and the pop-up's Log In tab. Component: `LogInForm`.

| Field | Name | Required | Message |
| --- | --- | --- | --- |
| Email | `email` | Yes | Enter the email address you use for the portal. |
| Password | `password` | Yes | Enter your password. |
| Keep me logged in (page only) | `remember` | No | Does nothing yet |

The Show/Hide button reveals the password. "Forgot Password?" only shows a note. Still to design: wrong email or
password, locked account, password reset, first-time set-up.

## 4. Staff Log-In

`/admin`. Component: `StaffLogIn`. Messages: "Enter your Captain email address." and "Enter your password." A CMS will
bring its own log-in.

## 5. Project Editor

`/admin/projects/new` and `/admin/projects/<slug>`. Component: `ProjectEditor`. Treat it as the field list for the CMS.

| Field | Required | Rule or message |
| --- | --- | --- |
| Project Name | Yes | Enter the project name. |
| Page Address | Yes | Filled in from the name until edited. Use lowercase letters, numbers and hyphens, and a name no other project uses. |
| City | Yes | Enter the city. |
| Builder | Yes | Enter the builder. |
| Sales Status | Yes | Now Selling, Coming Soon, Past |
| Home Type | Yes | Townhomes, Condominium, Detached Homes, Townhomes and Detached Homes |
| Starting Price | No | Free text. Empty shows "To Be Announced"; Past projects show "Sold Out". |
| Hero Image | Yes | Upload the hero image. JPG, PNG or WebP, at least 2400px wide. |
| Image Description | Yes | Describe the hero image. |
| Overview Text | No | Blank line between paragraphs. |
| Documents | No | PDF, up to 25 MB each. Add, name, replace, reorder, remove. Each needs a name: "Name this document, for example Price Sheet." |
| Gallery | No | Up to six images. The first appears largest. |
| Visibility | Yes | Published or Draft. New projects start as Draft. |
| Show in Featured Projects | No | |

The size, width and file limits are written as hints only. **The prototype does not enforce them.**

## Consent Wording (Needs a CASL Review)

Contact and registration share one required checkbox (`ConsentCheck`):

> I agree to the Privacy Policy and consent to being contacted about my inquiry as well as future Captain Real Estate
> news and projects knowing I may unsubscribe at any time. *

Two points for Captain's legal reviewer:

1. One required box covers both a reply to the inquiry and future marketing. Canada's anti-spam rules generally expect
   marketing consent to be asked for separately and to be optional.
2. The draft Privacy page says "consent to marketing is always a separate, optional choice", which is not what the forms do.

A likely fix is a second, unticked, optional checkbox for news. That is a design and legal decision, so it has not been made here.
