/**
 * The Setup section on the home page. Edit this file to change it.
 *
 * Set `enabled: false` on the section to hide it.
 */

export type SetupIcon =
  | "laptop"
  | "monitor"
  | "keyboard"
  | "mouse"
  | "light";

export type SetupItem = {
  name: string;
  icon: SetupIcon;
  href: string;
};

export const setupConfig: {
  enabled: boolean;
  title: string;
  gearLabel: string;
  items: SetupItem[];
} = {
  enabled: true,
  title: "Setup",
  gearLabel: "Gears",
  items: [
    { name: "Asus Vivobook S15", icon: "laptop", href: "https://amzn.to/4nUfxRo" },
    { name: "BenQ GW2490", icon: "monitor", href: "https://amzn.to/43CY1b6" },
    { name: "Aula F75", icon: "keyboard", href: "https://amzn.to/49wdld4" },
    { name: "Amkette XS Flow", icon: "mouse", href: "https://amzn.to/43GVegY" },
    { name: "Quntis light bar", icon: "light", href: "https://amzn.to/4331RKs" },
  ],
};
