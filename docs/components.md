# Components

Paths are inside `nextjs/src/components/`. Figma components are on the page "V3 Components", named Category/Name.

## Brand

| Component | Code |
| --- | --- |
| [Background Glow](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2041-7090) | `motion/BackgroundGlow.tsx` |
| [Logo](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=63-209) | `ui/Logo.tsx` |

## Actions

| Component | Code |
| --- | --- |
| [Metal Button](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2009-4455) | `motion/MetalOutline.tsx` inside an element with class `metal-btn` |
| [Button Primary](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2158-10572) | CSS `.btn .btn--primary` |
| [Button Outline](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2013-4387) | CSS `.btn .btn--secondary` |
| [Filter Button](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2041-6875) | `ui/FilterButtons.tsx` |
| [File Button](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2041-6902) | `portal/BrokerDashboard.tsx` |
| [Icon Button](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2059-6267) | CSS `.icon-btn` |
| [Upload Button](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2059-6297) | `admin/FilePicker.tsx` |
| [Prototype Button](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2074-8248) | CSS `.btn--proto` (remove before launch) |

## Forms

| Component | Code |
| --- | --- |
| [Form Field](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2013-4480) | `forms/Field.tsx` |
| [Sign-In Card](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2041-6708) | `forms/LogInForm.tsx`, `admin/StaffLogIn.tsx` |

## Navigation

| Component | Code |
| --- | --- |
| [Header](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2064-6507) | `layout/SiteHeader.tsx` |
| [Nav Link](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2013-4412) | `layout/SiteHeader.tsx` |
| [Account Menu](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2141-9612) | `layout/AccountMenu.tsx` |
| [Breadcrumb](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2041-6527) | `ui/Breadcrumb.tsx` |
| [Footer](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2064-6730) | `layout/SiteFooter.tsx` |

## Content

| Component | Code |
| --- | --- |
| [Project Tile](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2041-7063) | `project/ProjectTile.tsx` |
| [Tag](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2013-4402) | `ui/StatusTag.tsx` |
| [Fact List](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2135-9421) | `project/ProjectHero.tsx` |
| [Document Row](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2059-6206) | `project/ProjectDocuments.tsx` |
| [Documents Lock](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2145-10445) | `project/ProjectDocuments.tsx` |
| [Pillar](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2013-4431) | `home/DifferenceStage.tsx` |
| [Pillar Accordion](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2107-8528) | `home/DifferenceStage.tsx` |
| [Expertise Card](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2107-8508) | `home/Expertise.tsx` |
| [Service Card](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2013-4452) | `home/Expertise.tsx` |
| [Team Card](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2013-4457) | `ui/TeamCard.tsx` |
| [Resource Card](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2041-6807) | `portal/BrokerDashboard.tsx` |

## Admin

| Component | Code |
| --- | --- |
| [Admin Document Row](https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy?node-id=2059-6405) | `admin/DocumentsEditor.tsx` |

## In Code Only

No component on the Figma components page: access pop-up (`project/AccessDialog.tsx`), image carousel (`project/ImageCarousel.tsx`), toast message (`ui/Toast.tsx`), legal page layout (`legal/LegalPage.tsx`). The pop-up and carousel are drawn in the [page frames](pages.md).

## Usage Rules

- **Metal Button** is the lead-generation action: header "Work With Captain", hero "Explore Our Projects", "Contact Us Today", "Register For Project Details". One per block.
- **Button Outline** is the secondary action. **Button Primary** (white) is for Register and portal actions.
- **Status is never colour alone.** The tag always carries its label, and Coming Soon has a hollow dot.
- Icons are Material Symbols Rounded, in the sprite `public/img/icons.svg`. Add new ones to `IconName` in `ui/Icon.tsx`.
- Titles and labels use Title Case. A headline that ends in a full stop stays as written. Always "Log In" and "Log Out".
- No thin divider lines between sections, list items or in the footer; spacing separates them.
