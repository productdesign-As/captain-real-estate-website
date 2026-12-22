import type { SVGProps } from "react";

/** Material Symbols Rounded, plus the two social marks. Names match public/img/icons.svg and the Figma icon library. */
export type IconName =
  | "add"
  | "admin_panel_settings"
  | "arrow_downward"
  | "arrow_upward"
  | "call"
  | "chevron_left"
  | "chevron_right"
  | "close"
  | "delete"
  | "description"
  | "download"
  | "facebook"
  | "grid_view"
  | "instagram"
  | "keyboard_arrow_down"
  | "location_on"
  | "lock"
  | "logout"
  | "mail"
  | "person"
  | "upload";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  /** Leave out where the surrounding component's CSS sets the size. */
  size?: number;
}

export function Icon({ name, size, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" {...props}>
      <use href={`/img/icons.svg#i-${name}`} />
    </svg>
  );
}
