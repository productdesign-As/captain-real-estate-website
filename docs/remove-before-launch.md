# Remove Before Launch

Search the code for `PROTOTYPE`, `PLACEHOLDER`, `REVIEW ONLY`, `DRAFT` and `NOT DESIGNED` to find every item.

## Review Aids

`NEXT_PUBLIC_PROTOTYPE_TOOLS=off` hides these. Delete them once the choices are made.

- [ ] Homepage hero switch, Split / Full Width: `HeroLayoutSwitch.tsx`, `data-hero` in `app/layout.tsx`
- [ ] Project hero switch, V1 / V2 / V3: `ProjectHeroSwitch.tsx`, `useProjectHeroLayout.ts`
- [ ] The hero layouts not chosen, and their CSS
- [ ] Sample Broker and Sample Admin buttons
- [ ] The sample broker identity in `lib/broker.ts` (a fictional person)

## Placeholder Content

- [ ] **Eight invented team members** and their generated portraits: `placeholderTeam` in `content/team.ts`, `public/img/team/placeholder/`
- [ ] **Illustrative prices** in `content/projects.ts`
- [ ] Sample overview copy, document lists and shared gallery images in `content/projects.ts`
- [ ] Generated project images in `public/img/p/`. Replace with the builders' own renderings.
- [ ] Sample updates and resource lists in `content/portal.ts`
- [ ] Draft text on Privacy Policy and Terms & Conditions, including the draft notes
- [ ] "This prototype is not connected" messages in `lib/services.ts`, `AccessDialog.tsx`, `LogInForm.tsx` and the admin

Real content: project names, cities, builders and statuses; the four leaders; contact details.

## Simulated Features

- [ ] Everything in [What Is Simulated](simulated-features.md)

## Still to Design or Decide

- [ ] Homepage hero layout, and project hero V1, V2 or V3
- [ ] Consent wording ([CASL review](forms.md#consent-wording-needs-a-casl-review))
- [ ] Where form submissions go
- [ ] Server error and log-in error states, password reset
- [ ] 404 page. The build has a simple one made from existing styles.
- [ ] Browser tab icon and social sharing image. Neither exists yet.
- [ ] Analytics and cookie notice, if any
- [ ] Portal copy still says "One Sign-In for Every Project." and "Sign in once", and the admin says "signing in". The
      site's rule is "Log In" everywhere. The build keeps the prototype's words until the copy is changed there.
- [ ] Titles for Amit Airi and Ashish Wadhwa: the site says "Principal", the Figma homepage cards say "Partner"

## Before Going Live

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real address
- [ ] Add a sitemap and robots file, and redirects from the current website
