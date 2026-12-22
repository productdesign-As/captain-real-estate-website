# Pages and Differences

| Page | Route | Prototype | Figma Desktop | Tablet | Mobile |
| --- | --- | --- | --- | --- | --- |
| Home | `/` | `index.html` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2016-4380) | [768](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-6415) | [390](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2044-6046) |
| Project | `/projects/[slug]` | `project.html#belmont` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2038-5262) | [768](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-7036) | [390](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2044-6615) |
| Past Project | `/projects/the-treasury` | `project.html#the-treasury` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2038-5652) | [768](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-7486) | [390](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-9106) |
| About Captain & Our Team | `/team` | `team.html` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2167-10856) | [768](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2167-11192) | [390](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2167-11503) |
| Broker Portal, Log In | `/broker-portal` | `portal.html` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2038-5982) | [768](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-7822) | [390](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2044-6974) |
| Broker Portal, Dashboard | `/broker-portal/dashboard` | `portal.html#dashboard` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2038-6264) | [768](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-8015) | [390](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-9442) |
| Privacy Policy | `/privacy` | `privacy.html` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2038-6967) | [768](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-8631) | [390](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-10058) |
| Terms & Conditions | `/terms` | `terms.html` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2038-7179) | [768](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-8825) | [390](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2063-10252) |
| Project Admin, Log In | `/admin` | `admin.html` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2057-6293) |  |  |
| Project Admin, List | `/admin/projects` | `admin.html#list` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2057-6390) |  |  |
| Project Admin, Editor | `/admin/projects/[slug], /admin/projects/new` | `admin.html#edit/belmont` | [1440](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2057-6670) |  |  |

Also in Figma (desktop): [Hero, Full Width](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2019-4678), [Documents Unlocked](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2154-12134),
[Access Pop-up, Register](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2142-10139), [Access Pop-up, Log In](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2142-10346),
[Project Hero V1](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2159-10628), [V2](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2159-10743), [V3](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2159-10859).

Breakpoints: mobile up to 599px, tablet 600 to 1023px, desktop from 1024px. The CSS uses only `(max-width:1023px)` and
`(max-width:599px)` for layout, apart from one header adjustment at 1279px. Project Admin is designed for desktop only.

## Where the Build Differs From the Prototype

Every page was measured against the prototype at 1440, 768 and 390 pixels. Positions and sizes match to within 2 pixels,
apart from the footer, which is slightly shorter on some widths because one link is gone (first point below).

- **Design Foundations is not included.** It is an internal reference page; see `prototype/system.html`.
- **Real addresses.** `project.html#belmont` is now `/projects/belmont`. Unknown addresses give a 404.
- **Homepage sections** still open from links such as `/#projects`; the address then clears, so a refresh starts at the top.
- **The dashboard needs a log-in.** In the prototype, `portal.html#dashboard` logged you in.
- **Images** are single files; Next.js makes the smaller sizes.
- **The admin's price field** is filled in from the project. In the prototype it is always empty.
- **Two unused leftovers were dropped:** a per-document access setting and an old list of Captain's roles.

## Keeping the Two in Step

The prototype stays the design source. The three stylesheets in `nextjs/src/styles/` keep its class names, so a CSS change
can be copied across. `site.css` differs only in how fonts load. In `home.css`, keep `-webkit-backdrop-filter` **before**
`backdrop-filter`: in the other order the Next.js build drops the standard one and the header loses its blur.
