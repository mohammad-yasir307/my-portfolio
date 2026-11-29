// import { memo, useEffect, useState } from "react";
// import { AnimatePresence } from "motion/react";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import SmoothScroll from "./Components/SmoothScroll";
// import Preloader from "./Components/Preloader";
// import CustomCursor from "./Components/CustomCursor";
// import Navbar from "./Components/Navbar";
// import PerformanceManager from "./Components/PerformaceManager";
// import ScrollProgress from "./Components/ScrollProgress";
// import CardFX from "./Components/CardFX";
// import BackToTop from "./Components/BackToTop";
// import SectionDivider from "./Components/SectionDivider";

// import Hero from "./Sections/Hero";
// import Marquee from "./Sections/Marquee";
// import Services from "./Sections/Services";
// import About from "./Sections/About";
// import Projects from "./Sections/Projects";
// import Skills from "./Sections/Skills";
// import BeyondCode from "./Sections/BeyondCode";
// import Contact from "./Sections/Contact";

// // memo = a section never re-renders just because <App /> re-rendered.
// const MemoHero = memo(Hero);

// const SkillsDivider = memo(() => <SectionDivider number="04" label="SKILLS" />);
// const BeyondDivider = memo(() => (
//   <SectionDivider number="05" label="BEYOND CODE" />
// ));
// const LetsTalkMarquee = memo(() => (
//   <Marquee
//     id="lets-talk"
//     wordsA={["LET'S WORK TOGETHER", "SAY HELLO", "AVAILABLE FOR PROJECTS"]}
//     wordsB={["HAVE AN IDEA?", "LET'S BUILD SOMETHING", "GET IN TOUCH"]}
//   />
// ));

// // Every section below the Hero is built in the background while the
// // preloader is still on screen, so clicking "Enter" does not have to
// // render the whole website at once.
// const BELOW_FOLD_SECTIONS = [
//   { key: "marquee", Component: memo(Marquee) },
//   { key: "about", Component: memo(About) },
//   { key: "projects", Component: memo(Projects) },
//   { key: "services", Component: memo(Services) },
//   { key: "skills-divider", Component: SkillsDivider },
//   { key: "skills", Component: memo(Skills) },
//   { key: "beyond-divider", Component: BeyondDivider },
//   { key: "beyond", Component: memo(BeyondCode) },
//   { key: "talk", Component: LetsTalkMarquee },
//   { key: "contact", Component: memo(Contact) },
// ];

// const TOTAL_BELOW_FOLD = BELOW_FOLD_SECTIONS.length;

// const App = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [hasEntered, setHasEntered] = useState(false);
//   const [preparedCount, setPreparedCount] = useState(0);

//   // Build the sections one by one while the preloader is showing.
//   useEffect(() => {
//     if (preparedCount >= TOTAL_BELOW_FOLD) return;

//     const delay = preparedCount === 0 ? 900 : 300;
//     let idleHandle = null;

//     const timer = setTimeout(() => {
//       const prepareNext = () => {
//         setPreparedCount((count) =>
//           Math.min(count + 1, TOTAL_BELOW_FOLD)
//         );
//       };

//       if ("requestIdleCallback" in window) {
//         idleHandle = window.requestIdleCallback(prepareNext, {
//           timeout: 1500,
//         });
//       } else {
//         prepareNext();
//       }
//     }, delay);

//     return () => {
//       clearTimeout(timer);

//       if (idleHandle !== null && "cancelIdleCallback" in window) {
//         window.cancelIdleCallback(idleHandle);
//       }
//     };
//   }, [preparedCount]);

//   // Once every section is built, measure the whole page ONCE while the
//   // preloader is still on screen. (This heavy job used to run right after
//   // "Enter", which was the lag you felt until the Hero finished loading.)
//   useEffect(() => {
//     if (hasEntered || preparedCount < TOTAL_BELOW_FOLD) return;

//     let idleHandle = null;

//     const timer = setTimeout(() => {
//       const measurePage = () => {
//         ScrollTrigger.refresh();
//       };

//       if ("requestIdleCallback" in window) {
//         idleHandle = window.requestIdleCallback(measurePage, {
//           timeout: 1500,
//         });
//       } else {
//         measurePage();
//       }
//     }, 600);

//     return () => {
//       clearTimeout(timer);

//       if (idleHandle !== null && "cancelIdleCallback" in window) {
//         window.cancelIdleCallback(idleHandle);
//       }
//     };
//   }, [preparedCount, hasEntered]);

//   // Lock page scroll until the user has entered the website.
//   useEffect(() => {
//     const root = document.documentElement;

//     root.style.overflow = hasEntered ? "" : "hidden";

//     return () => {
//       root.style.overflow = "";
//     };
//   }, [hasEntered]);

//   // If the user is quick, whatever is missing is mounted right away.
//   const visibleCount = hasEntered ? TOTAL_BELOW_FOLD : preparedCount;

//   return (
//     <div className="portfolio-scene">
//       <CustomCursor />
//       <CardFX />

//       <div className="portfolio-content">
//         <AnimatePresence
//           onExitComplete={() => {
//             setHasEntered(true);
//           }}
//         >
//           {isLoading && (
//             <Preloader
//               onComplete={() => {
//                 setIsLoading(false);
//               }}
//             />
//           )}
//         </AnimatePresence>

//         {hasEntered && <Navbar />}
//         {hasEntered && <ScrollProgress />}
//         {hasEntered && <BackToTop />}

//         <main>
//           {/* Same height as the Hero, so every section below keeps its
//               exact scroll position (nothing shifts when Hero appears). */}
//           {hasEntered ? (
//             <MemoHero />
//           ) : (
//             <div aria-hidden="true" style={{ minHeight: "100vh" }} />
//           )}

//           {BELOW_FOLD_SECTIONS.slice(0, visibleCount).map(
//             ({ key, Component }) => (
//               <Component key={key} />
//             )
//           )}
//         </main>

//         <PerformanceManager
//           sectionCount={visibleCount + (hasEntered ? 1 : 0)}
//           forceHidden={!hasEntered}
//         />

//         {/* Mount only after all portfolio sections exist */}
//         {hasEntered && <SmoothScroll />}
//       </div>
//     </div>
//   );
// };

// export default App;













import { memo, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SmoothScroll from "./Components/SmoothScroll";
import Preloader from "./Components/Preloader";
import CustomCursor from "./Components/CustomCursor";
import Navbar from "./Components/Navbar";
import PerformanceManager from "./Components/PerformaceManager";
import ScrollProgress from "./Components/ScrollProgress";
import CardFX from "./Components/CardFX";
import BackToTop from "./Components/BackToTop";
import SectionDivider from "./Components/SectionDivider";

import Hero from "./Sections/Hero";
import Marquee from "./Sections/Marquee";
import Services from "./Sections/Services";
import About from "./Sections/About";
import Projects from "./Sections/Projects";
import Skills from "./Sections/Skills";
import BeyondCode from "./Sections/BeyondCode";
import Contact from "./Sections/Contact";

const MemoHero = memo(Hero);

const SkillsDivider = memo(() => <SectionDivider number="04" label="SKILLS" />);
const BeyondDivider = memo(() => (
  <SectionDivider number="05" label="BEYOND CODE" />
));
const LetsTalkMarquee = memo(() => (
  <Marquee
    id="lets-talk"
    wordsA={["LET'S WORK TOGETHER", "SAY HELLO", "AVAILABLE FOR PROJECTS"]}
    wordsB={["HAVE AN IDEA?", "LET'S BUILD SOMETHING", "GET IN TOUCH"]}
  />
));

const BELOW_FOLD_SECTIONS = [
  { key: "marquee", Component: memo(Marquee) },
  { key: "about", Component: memo(About) },
  { key: "projects", Component: memo(Projects) },
  { key: "services", Component: memo(Services) },
  { key: "skills-divider", Component: SkillsDivider },
  { key: "skills", Component: memo(Skills) },
  { key: "beyond-divider", Component: BeyondDivider },
  { key: "beyond", Component: memo(BeyondCode) },
  { key: "talk", Component: LetsTalkMarquee },
  { key: "contact", Component: memo(Contact) },
];

const TOTAL_BELOW_FOLD = BELOW_FOLD_SECTIONS.length;

const hasSeenPreloader = () => {
  try {
    return sessionStorage.getItem("yasir_preloader_seen") === "1";
  } catch {
    return false;
  }
};

const App = () => {
  const alreadySeen = hasSeenPreloader();

  const [isLoading, setIsLoading] = useState(!alreadySeen);
  const [hasEntered, setHasEntered] = useState(alreadySeen);
  const [preparedCount, setPreparedCount] = useState(
    alreadySeen ? TOTAL_BELOW_FOLD : 0
  );

  // Build sections gradually while preloader is visible
  useEffect(() => {
    if (preparedCount >= TOTAL_BELOW_FOLD) return;

    const delay = preparedCount === 0 ? 250 : 120;
    let idleHandle = null;

    const timer = setTimeout(() => {
      const prepareNext = () => {
        setPreparedCount((count) => Math.min(count + 1, TOTAL_BELOW_FOLD));
      };

      if ("requestIdleCallback" in window) {
        idleHandle = window.requestIdleCallback(prepareNext, { timeout: 800 });
      } else {
        prepareNext();
      }
    }, delay);

    return () => {
      clearTimeout(timer);
      if (idleHandle !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleHandle);
      }
    };
  }, [preparedCount]);

  // Refresh ScrollTrigger once all sections are mounted
  useEffect(() => {
    if (preparedCount < TOTAL_BELOW_FOLD) return;

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => clearTimeout(timer);
  }, [preparedCount, hasEntered]);

  // Lock page scroll until preloader exits
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = hasEntered ? "" : "hidden";

    return () => {
      root.style.overflow = "";
    };
  }, [hasEntered]);

  const handlePreloaderComplete = () => {
    try {
      sessionStorage.setItem("yasir_preloader_seen", "1");
    } catch {
      // ignore storage errors
    }
    setIsLoading(false);
  };

  const visibleCount = hasEntered ? TOTAL_BELOW_FOLD : preparedCount;

  return (
    <div className="portfolio-scene">
      <CustomCursor />
      <CardFX />

      <div className="portfolio-content">
        <AnimatePresence
          onExitComplete={() => {
            setHasEntered(true);
          }}
        >
          {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
        </AnimatePresence>

        {hasEntered && <Navbar />}
        {hasEntered && <ScrollProgress />}
        {hasEntered && <BackToTop />}

        <main>
          {hasEntered ? (
            <MemoHero />
          ) : (
            <div aria-hidden="true" style={{ minHeight: "100vh" }} />
          )}

          {BELOW_FOLD_SECTIONS.slice(0, visibleCount).map(
            ({ key, Component }) => (
              <Component key={key} />
            )
          )}
        </main>

        <PerformanceManager
          sectionCount={visibleCount + (hasEntered ? 1 : 0)}
          forceHidden={!hasEntered}
        />

        {hasEntered && <SmoothScroll />}
      </div>
    </div>
  );
};

export default App;