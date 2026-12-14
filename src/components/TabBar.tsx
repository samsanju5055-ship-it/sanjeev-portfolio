import Icon, { type IconName } from "./Icon";

export type Tab = "home" | "projects" | "skills" | "experience" | "hire";

const tabs: { id: Tab; label: string; icon: IconName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "projects", label: "Projects", icon: "grid" },
  { id: "skills", label: "Skills", icon: "code" },
  { id: "experience", label: "Experience", icon: "briefcase" },
  { id: "hire", label: "Hire", icon: "person" },
];

interface Props {
  active: Tab;
  inert: boolean;
  onSelect: (tab: Tab) => void;
}

export default function TabBar({ active, inert, onSelect }: Props) {
  return (
    <nav className="tabs" aria-label="App screens" inert={inert}>
      {tabs.map((tab) => (
        <button key={tab.id} type="button" aria-current={active === tab.id ? "page" : undefined} onClick={() => onSelect(tab.id)}>
          <Icon name={tab.icon} />
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
