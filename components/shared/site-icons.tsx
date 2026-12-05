import type { SVGProps } from "react";

export type SiteIconProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
};

type IconSprite = "site-icons" | "extra-icons";

// Scope the pre-built Scribbles sprites to site controls, never a global icon provider.
// Registry components, demos, brand marks, and custom stickers keep their icons.
function createSiteIcon(id: string, sprite: IconSprite) {
  return function SiteIcon({ size = 24, ...props }: SiteIconProps) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 256 256"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        <use href={`/icons/${sprite}.svg#${id}`} />
      </svg>
    );
  };
}

// Core shell + home page icons (preloaded in layout)
export const ArrowUpRight = createSiteIcon("arrow-up-right", "site-icons");
export const Copy = createSiteIcon("copy", "site-icons");
export const Moon = createSiteIcon("moon", "site-icons");
export const Plus = createSiteIcon("plus", "site-icons");
export const Search = createSiteIcon("search", "site-icons");
export const Star = createSiteIcon("star", "site-icons");
export const Sun = createSiteIcon("sun", "site-icons");
export const X = createSiteIcon("x", "site-icons");


// Components showcase, command palette, and error boundary icons
export const CodeXml = createSiteIcon("code-xml", "extra-icons");
export const Contrast = createSiteIcon("contrast", "extra-icons");
export const FolderOpen = createSiteIcon("folder-open", "extra-icons");
export const Home = createSiteIcon("house", "extra-icons");
export const Layers = createSiteIcon("layers", "extra-icons");
export const Link = createSiteIcon("link", "extra-icons");
export const Monitor = createSiteIcon("monitor", "extra-icons");
export const RotateCcw = createSiteIcon("rotate-ccw", "extra-icons");
