import { useEffect, useState } from "react";
import { WindowProvider } from "./os/WindowManager";
import { MenuBar } from "./os/MenuBar";
import { Desktop } from "./os/Desktop";
import { Dock } from "./os/Dock";
import { BootScreen } from "./os/BootScreen";

export default function App() {
  const [booted, setBooted] = useState(() => sessionStorage.getItem("booted") === "1");

  useEffect(() => {
    if (booted) sessionStorage.setItem("booted", "1");
  }, [booted]);

  if (!booted) return <BootScreen onDone={() => setBooted(true)} />;

  return (
    <WindowProvider>
      <div className="os">
        <MenuBar />
        <Desktop />
        <Dock />
      </div>
    </WindowProvider>
  );
}
