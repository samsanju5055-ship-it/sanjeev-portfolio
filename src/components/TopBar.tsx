import type { Ref } from "react";
import Icon from "./Icon";

interface Props {
  title: string;
  /** Content has scrolled under the bar, so it needs a background. */
  solid: boolean;
  tone: "light" | "dark" | "colored";
  backRef: Ref<HTMLButtonElement>;
  /** Left out on the first screen, which has nothing to go back to. */
  onBack?: () => void;
}

/** Stays put while the screen under it scrolls. */
export default function TopBar({ title, solid, tone, backRef, onBack }: Props) {
  return (
    <div className={`topbar ${tone}${solid ? " solid" : ""}`}>
      {onBack && (
        <button type="button" className="back" ref={backRef} aria-label="Back" onClick={onBack}>
          <Icon name="back" />
        </button>
      )}
      <b aria-hidden="true">{title}</b>
    </div>
  );
}
