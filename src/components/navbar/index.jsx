import { useState, useEffect } from "react";
import "./style.css";
import LanguageSelect from "../buttonLang/index.jsx";

function Navbar({ darkMode, handleChangeTheme, defaultLang, handleChangeLang }) {
  const translations = {
    en: {
      about: "About",
      capabilities: "Capabilities",
      journey: "Journey",
      projects: "Projects",
      contact: "Contact"
    },
    pt: {
      about: "Sobre",
      capabilities: "Habilidades",
      journey: "Jornada",
      projects: "Projetos",
      contact: "Contato"
    }
  };

  const t = translations[defaultLang] || translations.pt;

  const [activeLink, setActiveLink] = useState("about");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (sections.length === 0) return;

    const navbar = document.querySelector(".navbar-container");
    let animationFrame;

    const updateActiveLink = () => {
      const activationLine = (navbar?.getBoundingClientRect().bottom ?? 0) + 16;
      const atPageEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let currentSection = sections[0].id;

      if (atPageEnd) {
        currentSection = sections[sections.length - 1].id;
      } else {
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= activationLine) {
            currentSection = section.id;
          } else {
            break;
          }
        }
      }

      setActiveLink(currentSection);
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(updateActiveLink);
    };

    updateActiveLink();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="navbar-container">
      <div className="divNav">
        <nav className="nav">
          <div className="logo">
            {/* <img src="" alt="logo" /> */}
          </div>

          <div className="nav-options">
            <ul>
              <li>
                <a
                  href="#about"
                  className={activeLink === "about" ? "active" : ""}
                >
                  {t.about}
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  className={activeLink === "capabilities" ? "active" : ""}
                >
                  {t.capabilities}
                </a>
              </li>
              <li>
                <a
                  href="#journey"
                  className={activeLink === "journey" ? "active" : ""}
                >
                  {t.journey}
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className={activeLink === "projects" ? "active" : ""}
                >
                  {t.projects}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className={activeLink === "contact" ? "active" : ""}
                >
                  {t.contact}
                </a>
              </li>
            </ul>

            <div className="div-button-theme-mode">
              <a
                type="button"
                className="btn"
                onClick={handleChangeTheme}
                aria-label="Change theme"
              >
                {darkMode ? (
                  <i className="bi bi-moon-fill"></i>
                ) : (
                  <i className="bi bi-brightness-high-fill"></i>
                )}
              </a>
            </div>
            <LanguageSelect lang={defaultLang} handleChangeLang={handleChangeLang} />
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
