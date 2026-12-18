import { useEffect, useRef, useState } from "react";
import { useWM } from "../os/windowContext";
import type { AppId } from "../data/apps";
import { profile, projects, skills, experience, education } from "../data/resume";

type Line = { kind: "in" | "out" | "err"; text: string };

const HELP = `Available commands:
  help            show this help
  about           who is rob?
  whoami          ...
  projects        list portfolio projects
  skills          list the stack
  experience      work history
  education       schooling
  contact         how to reach me
  resume          open the résumé (pdf)
  open <app>      open an app window (about, projects, skills, career,
                  education, contact, resume, terminal)
  neofetch        system info
  echo <text>     print text
  date            current date
  clear           clear the screen`;

const OPENABLE: AppId[] = ["about", "projects", "skills", "career", "education", "contact", "resume", "terminal"];

export function TerminalApp() {
  const { openApp } = useWM();
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: `HilesOS shell · type 'help' to get started.` },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const print = (out: Line[]) => setLines((l) => [...l, ...out]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    print([{ kind: "in", text: cmd }]);
    if (!cmd) return;
    setHistory((h) => [cmd, ...h]);
    const [name, ...args] = cmd.split(/\s+/);
    const arg = args.join(" ");

    switch (name.toLowerCase()) {
      case "help":
        return print([{ kind: "out", text: HELP }]);
      case "whoami":
        return print([{ kind: "out", text: `${profile.handle} — ${profile.title}` }]);
      case "about":
        return print([{ kind: "out", text: profile.summary }]);
      case "projects":
        return print(
          projects.map((p) => ({ kind: "out" as const, text: `${p.emoji}  ${p.name.padEnd(14)} ${p.tag}` })),
        );
      case "skills":
        return print(
          skills.map((g) => ({ kind: "out" as const, text: `${g.label}: ${g.items.join(", ")}` })),
        );
      case "experience":
      case "career":
        return print(
          experience.map((j) => ({
            kind: "out" as const,
            text: `${j.period}  ${j.role} @ ${j.company}`,
          })),
        );
      case "education":
        return print([
          { kind: "out", text: `${education.degree} — ${education.school} (${education.period})` },
        ]);
      case "contact":
        return print([
          { kind: "out", text: `email   ${profile.email}` },
          { kind: "out", text: `github  ${profile.github}` },
          { kind: "out", text: `linkedin  ${profile.linkedin}` },
          { kind: "out", text: `loc     ${profile.location}` },
        ]);
      case "resume":
        openApp("resume");
        return print([{ kind: "out", text: "opening Resume.pdf …" }]);
      case "open": {
        const target = arg.toLowerCase() as AppId;
        if (OPENABLE.includes(target)) {
          openApp(target);
          return print([{ kind: "out", text: `opening ${target} …` }]);
        }
        return print([{ kind: "err", text: `open: unknown app '${arg}'. try: ${OPENABLE.join(", ")}` }]);
      }
      case "neofetch":
        return print([{ kind: "out", text: neofetch() }]);
      case "echo":
        return print([{ kind: "out", text: arg }]);
      case "date":
        return print([{ kind: "out", text: new Date().toString() }]);
      case "clear":
        return setLines([]);
      case "sudo":
        return print([{ kind: "err", text: `nice try. ${profile.name.split(" ")[0]} is not in the sudoers file. 😎` }]);
      case "ls":
        return print([{ kind: "out", text: "about  projects  skills  experience  education  contact  resume" }]);
      default:
        return print([{ kind: "err", text: `command not found: ${name} — type 'help'` }]);
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(value);
      setValue("");
      setHIdx(-1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const ni = Math.min(history.length - 1, hIdx + 1);
      if (history[ni] != null) {
        setHIdx(ni);
        setValue(history[ni]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const ni = hIdx - 1;
      setHIdx(ni);
      setValue(ni >= 0 ? history[ni] : "");
    }
  };

  return (
    <div className="app term" onClick={() => inputRef.current?.focus()}>
      <div className="term-screen">
        {lines.map((l, i) => (
          <div key={i} className={`term-line ${l.kind}`}>
            {l.kind === "in" ? <span className="term-prompt">{prompt()}</span> : null}
            <pre>{l.text}</pre>
          </div>
        ))}
        <div className="term-line input-line">
          <span className="term-prompt">{prompt()}</span>
          <input
            ref={inputRef}
            className="term-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-label="terminal input"
          />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
}

function prompt() {
  return `${profile.handle}@hilesos ~ %`;
}

function neofetch() {
  return [
    "        .--.         rhiles1@hilesos",
    "       |o_o |        -----------------",
    "       |:_/ |        OS:     HilesOS 4.2",
    `      //   \\ \\       Role:   ${profile.title}`,
    "     (|     | )      Uptime: 5+ years",
    "    /'\\_   _/`\\      Shell:  rh-sh",
    "    \\___)=(___/      Stack:  C#/.NET · Python · TS",
  ].join("\n");
}
