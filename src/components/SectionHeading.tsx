import type { ReactNode } from "react";
import { IconDome } from "./icons";
import Reveal from "./Reveal";

export default function SectionHeading({ label, title }: { label: string; title: ReactNode }) {
  return (
    <Reveal>
      <p className="kicker section-kicker">
        <IconDome />
        {label}
      </p>
      <h2 className="display section-title">{title}</h2>
    </Reveal>
  );
}