import { useEffect, useState } from "react";
import { profile } from "../data/resume";

const LINES = [
  "HilesOS BIOS v4.2 — POST OK",
  "init backend services .......... ok",
  "mount /dev/redis ............... ok",
  "connect azure region us-east ... ok",
  "spawn gRPC listeners ........... ok",
  "loading résumé kernel .......... ok",
  "starting window server ......... ok",
];

export function BootScreen({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (shown < LINES.length) {
      const t = setTimeout(() => setShown((s) => s + 1), 180 + Math.random() * 120);
      return () => clearTimeout(t);
    }
    const t1 = setTimeout(() => setFading(true), 500);
    const t2 = setTimeout(onDone, 1050);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [shown, onDone]);

  return (
    <div className={`boot ${fading ? "boot-out" : ""}`} onClick={onDone}>
      <div className="boot-logo">
        <span className="boot-mark">{profile.name.split(" ")[0][0]}</span>
      </div>
      <div className="boot-name">{profile.name.split(" ")[0]}OS</div>
      <pre className="boot-log">
        {LINES.slice(0, shown).map((l, i) => (
          <div key={i} className="boot-line">
            <span className="boot-ok">[ OK ]</span> {l}
          </div>
        ))}
        {shown >= LINES.length && <div className="boot-cursor">▌ press anything to enter</div>}
      </pre>
      <div className="boot-bar">
        <div className="boot-bar-fill" style={{ width: `${(shown / LINES.length) * 100}%` }} />
      </div>
    </div>
  );
}
