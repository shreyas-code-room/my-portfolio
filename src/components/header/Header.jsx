import React, { useEffect, useState } from "react";
import NavLink from "./NavLink";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.5 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  // useEffect(() => {
  //   const sections = NAV.map((n) => document.getElementById(n.id));

  //   const obs = new IntersectionObserver(
  //     (entries) => {
  //       entries.forEach((entry) => {
  //         if (entry.isIntersecting) {
  //           setActive(entry.target.id);
  //         }
  //       });
  //     },
  //     {
  //       rootMargin: "-50% 0px -50% 0px", // Perfect center detection
  //       threshold: 0.01,
  //     }
  //   );

  //   sections.forEach((sec) => sec && obs.observe(sec));

  //   return () => obs.disconnect();
  // }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6">
      <div className="w-full flex items-center justify-between glass rounded-2xl p-3 shadow-deep">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-semibold shadow">
            SB
          </div>
          <div>
            <div className="text-sm font-semibold">Shreyas B</div>
            <div className="text-xs text-gray-400">MCA • Full Stack / ML</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-4">
          {NAV.map((n) => (
            <NavLink
              key={n.id}
              href={`#${n.id}`}
              label={n.label}
              active={active === n.id}
            />
          ))}

          <a
            href={"/mnt/data/SHREYAS-B-CV-Resume (2).pdf"}
            target="_blank"
            rel="noreferrer"
            className="ml-3 px-3 py-2 rounded-full bg-indigo-600 text-white text-sm shadow hover:opacity-95"
          >
            Resume
          </a>
        </nav>

        <div className="md:hidden text-sm">
          <a
            href={"/mnt/data/SHREYAS-B-CV-Resume (2).pdf"}
            className="text-indigo-600"
          >
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
