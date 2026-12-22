# Data

Types: `nextjs/src/types/index.ts`. Content: `nextjs/src/content/`. The pages only call the functions there
(`getProjects`, `getProject`, `getOverview`, `getDocuments`, `getGallery`, `getPrice`, `getMoreProjects`), so a CMS can
replace the content without changing the pages.

## Project

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `slug` | string | Yes | Page address. Lowercase letters, numbers and hyphens. Unique. |
| `name`, `city`, `builder` | string | Yes | |
| `status` | `now`, `soon`, `past` | Yes | Now Selling, Coming Soon, Past |
| `type` | `town`, `condo`, `single`, `mixed` | Yes | Townhomes, Condominium, Detached Homes, Townhomes and Detached Homes |
| `price` | string | No | Free text. Empty: "To Be Announced". Past: always "Sold Out". |
| `image` | string | Yes | File name in `public/img/p`. An upload in a CMS. |
| `imageAlt` | string | Yes | The page adds "Name, City:" in front. |
| `overview` | string[] | No | Paragraphs. Empty shows sample copy. |
| `documents` | Document[] | No | Empty shows sample documents for the status. |
| `featured` | boolean | Yes | Shown on the homepage. The first featured project gets the large tile. |

A CMS also needs `gallery` (up to six images with descriptions; the build fills it from sample images) and `published`.

What the status changes:

| | Now Selling | Coming Soon | Past |
| --- | --- | --- | --- |
| Tag | Emerald | Amber, hollow dot | Rose |
| Registration | "Register Now" | "Register for Updates" | Closed panel |
| Locked documents | Register or Log In | Register or Log In | Contact Us or Log In |

## Document

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `name` | string | Yes | For example Brochure |
| `file` | string | Not yet | PDF, up to 25 MB. No real files exist. Order in the list is the order shown. |

## Team Member

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `slug`, `name`, `role`, `bio` | string | Yes | |
| `photo`, `photoAlt` | string | Yes | |
| `placeholder` | boolean | No | `true` marks an invented profile. Remove all of these before launch. |

`leadership` holds four real people, also used on the homepage. `placeholderTeam` holds eight invented ones.

## Submissions

`ContactInquiry` and `ProjectRegistration` in `src/lib/services.ts`. See [Forms](forms.md).
