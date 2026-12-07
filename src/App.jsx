import { useState } from "react";
import LegendNav from "./components/legendNav";
import Section from "./components/Section";
import FullScreenSection from "./components/FullScreenSection";
// import Library from "./components/Library";
import ClientPage from "./components/SidescrollingPhotographyPage";
import SidescrollingGraphicsPage from "./components/SidescrollingGraphicsPage";
import PleasuresNowPage from "./components/PleasuresNowPage";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sections = [
    { id: "home", label: "Home" },
    // { id: "library", label: "Library" },
    { id: "pleasures-now", label: "Pleasures Now" },
    { id: "puppet-theater", label: "Puppet Theater" },
    { id: "shell-corp", label: "Shell Corp." },
    { id: "rose-in-good-faith", label: "Rose In Good Faith" },
    { id: "elizabeth-bay", label: "Elizabeth Bay Ltd." },
    { id: "graphic-design", label: "Graphic Design" },
    // { id: "contact", label: "Contact" },
  ];

  function scrollToSection(idx) {
    const el = document.getElementById(sections[idx].id);
    if (!el) return;
    window.scrollTo({
      top: el.offsetTop,
      behavior: "smooth",
    });
  }

  return (
    <div className="transition-colors duration-500 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 min-h-screen google-sans-code-mypfolio flex rounded-xl">
      <LegendNav sections={sections} onToggle={setSidebarOpen} />

      <div
        className={`transition-all duration-300 flex-1 min-w-0 ${
          sidebarOpen ? "ml-32 sm:ml-52" : "ml-0 sm:ml-5"
        }`}
      >
        <FullScreenSection id="home">
          <div className="d-flex justify-content-center align-items-center">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <img
                  src="https://jackweaklyportfolio.s3.us-east-2.amazonaws.com/Portfolio+Assets/ToothandNailLogoMain.png"
                  alt="Tooth And Nail logo"
                  className="w-[200px] h-[200px] mb-[4vh] mt-[7vh] md:mt-[20vh] lg:mt-[20vh]"
                />
              </div>

              <div className="d-flex flex-col gap-3 mb-[4vh]">
                <h3 className="ml-2 text-2xl font-semibold mb-[2vh]">
                  JACK WEAKLY
                </h3>
                <p className="my-[2vh]">
                  <a href="https://www.instagram.com/jackadaktal/">
                    @jackadaktal
                  </a>{" "}
                </p>
                <p>
                  <a href="mailto:jack@toothandnail.xyz">
                    jack@toothandnail.xyz
                  </a>
                </p>
              </div>

              <div className="mx-auto max-w-md text-left mt-[2vh] mb-[4vh] px-4">
                <p className="mb-3">
                  Tooth &amp; Nail is my design practice for clothing brands. I design the garments and graphics, write the tech packs, and run sampling and production with the factory.
                </p>
                <p>
                  When a brand needs more, I also handle the Shopify store, email and paid media. Clients include Puppet Theater, Shell Corp, Elizabeth Bay and Pleasures.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-x-1 gap-y-2 px-4 py-5">
                {sections.map((section, idx) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(idx)}
                    className="px-2 text-left text-sm hover:underline text-black dark:text-white google-sans-code-mypfolio"
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </FullScreenSection>

        {/* <Section id="library">
          <Library />
        </Section> */}

        {/* <Section id="graphics">
          <GraphicsPage />
        </Section> */}

        <Section id="pleasures-now">
          <PleasuresNowPage />
        </Section>

        <Section id="puppet-theater">
          <ClientPage client="puppetTheater" />
        </Section>

        <Section id="shell-corp">
          <ClientPage client="shellCorp" />
        </Section>

        <Section id="rose-in-good-faith">
          <ClientPage client="roseInGoodFaith" />
        </Section>

        <Section id="elizabeth-bay">
          <ClientPage client="elizabethBay" />
        </Section>

        <Section id="graphic-design">
          <SidescrollingGraphicsPage />
        </Section>


        {/* <Section id="contact">
          <h2 className="ml-2 text-4xl font-semibold mb-2">Contact</h2>
          <p className="ml-2">
            <a href="https://www.instagram.com/jackadaktal/">@jackadaktal</a>
          </p>
          <p className="ml-2">
            <a href="mailto:jack@toothandnail.xyz">jack@toothandnail.xyz</a>
          </p>
        </Section> */}
      </div>
    </div>
  );
}

export default App;
