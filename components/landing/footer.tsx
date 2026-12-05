import dynamic from "next/dynamic";
import { VisitorCounter } from "@/components/landing/visitor-counter";

const FooterScene = dynamic(() =>
  import("@/components/landing/footer-scene").then((mod) => mod.FooterScene),
);

export function Footer({ compact }: { compact?: boolean }) {
  return (
    <FooterScene compact={compact}>
      <VisitorCounter />
    </FooterScene>
  );
}
