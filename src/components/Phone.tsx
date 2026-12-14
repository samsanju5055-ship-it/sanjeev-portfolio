import { useEffect, useRef, useState, type UIEvent } from "react";
import { projects, type ProjectId } from "../data/projects";
import ProjectScreen from "./ProjectScreen";
import Splash from "./Splash";
import StatusBar from "./StatusBar";
import TabBar, { type Tab } from "./TabBar";
import TopBar from "./TopBar";
import HomeView from "./HomeView";
import { ExperienceView, ProfileView, ProjectsView, SkillsView, View } from "./Views";

type Screen = Tab | "sheet";

const titles: Record<Tab, string> = { home: "Ramaiah Sanjeev", projects: "Projects", skills: "Skills", experience: "Experience", hire: "Profile" };

/** The phone works like a small app: tabs switch screens, projects slide in over them. */
export default function Phone() {
  const [tab, setTab] = useState<Tab>("home");
  const [projectId, setProjectId] = useState<ProjectId | null>(null);
  const [open, setOpen] = useState(false);
  const [visit, setVisit] = useState(0); // a new visit resets the cards on a project screen
  const [splashDone, setSplashDone] = useState(false);
  const [toast, setToast] = useState(false);
  const [scrolled, setScrolled] = useState<Partial<Record<Screen, boolean>>>({});

  const phone = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const atHome = useRef(true);
  atHome.current = tab === "home" && !open;

  const project = projects.find((p) => p.id === projectId);
  const screen: Screen = open ? "sheet" : tab;
  const solid = !!scrolled[screen];
  const dark = screen === "skills" || screen === "experience";
  // status bar text is dark on light screens
  const light = solid ? !dark : screen === "projects";

  const onScroll = (name: Screen, limit: number) => (event: UIEvent<HTMLDivElement>) => {
    const past = event.currentTarget.scrollTop > limit;
    setScrolled((now) => (!!now[name] === past ? now : { ...now, [name]: past }));
  };

  function goBack() {
    if (open) return setOpen(false);
    selectTab("home");
    phone.current!.querySelector<HTMLButtonElement>(".tabs button")!.focus({ preventScroll: true });
  }

  function selectTab(next: Tab) {
    opener.current = null;
    setOpen(false);
    setToast(false);
    setTab(next);
  }

  function openProject(id: ProjectId, from: HTMLElement) {
    opener.current = from;
    setProjectId(id);
    setVisit((n) => n + 1);
    setToast(false);
    setScrolled((now) => ({ ...now, sheet: false }));
    setOpen(true);
  }

  useEffect(() => {
    if (!open) {
      // back on the screen behind: return focus to the button that opened the project
      opener.current?.focus({ preventScroll: true });
      return;
    }
    sheet.current!.scrollTop = 0;
    back.current!.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, visit]);

  // the message pops up once the home screen is showing
  useEffect(() => {
    if (!splashDone) return;
    const show = setTimeout(() => atHome.current && setToast(true), 900);
    const hide = setTimeout(() => setToast(false), 6900);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [splashDone]);

  const view = (name: Tab) => ({ active: tab === name, covered: open || !splashDone });

  return (
    <div className="phone">
      <div className={light ? "glass light" : "glass"} ref={phone}>
        <StatusBar />
        <Splash phone={phone} done={splashDone} onDone={() => setSplashDone(true)} />

        <div className="views">
          <View {...view("home")} onScroll={onScroll("home", 100)}><HomeView started={splashDone} live={splashDone && tab === "home" && !open} onSelect={selectTab} onOpen={openProject} /></View>
          <View {...view("projects")} onScroll={onScroll("projects", 8)}><ProjectsView onOpen={openProject} /></View>
          <View {...view("skills")} className="dark" onScroll={onScroll("skills", 8)}><SkillsView /></View>
          <View {...view("experience")} className="dark" onScroll={onScroll("experience", 8)}><ExperienceView /></View>
          <View {...view("hire")} className="profile" onScroll={onScroll("hire", 60)}>
            <ProfileView />
          </View>

          <div className={open ? "sheet designed open" : "sheet designed"} ref={sheet} inert={!open} onScroll={onScroll("sheet", 130)}>
            {project && <ProjectScreen key={visit} project={project} />}
          </div>

          {splashDone && (
            <TopBar
              title={open ? (project?.name ?? "") : titles[tab]}
              solid={solid}
              tone={dark ? "dark" : screen === "projects" ? "light" : "colored"}
              backRef={back}
              onBack={screen === "home" ? undefined : goBack}
            />
          )}

          <button type="button" className="toast" hidden={!toast} onClick={() => selectTab("hire")}>
            <b>New message</b>Have a project or a role? Tap to reach Sanjeev.
          </button>
        </div>

        <TabBar active={tab} inert={!splashDone} onSelect={selectTab} />
      </div>
    </div>
  );
}
