import { lazy, Suspense, useEffect, useRef, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import GraphicGallery from "./GraphicGallery";
import Landing from "./Landing";
import Navbar from "./Navbar";
import Photography from "./Photography";
import VideoEditing from "./VideoEditing";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import "./styles/Portfolio.css";

const TechStack = lazy(() => import("./TechStack"));

const MainContainer = () => {
  const [isDesktopView, setIsDesktopView] = useState(window.innerWidth > 1024);
  const [shouldLoadTechStack, setShouldLoadTechStack] = useState(false);
  const techStackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => setIsDesktopView(window.innerWidth > 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const section = techStackRef.current;
    if (!isDesktopView || shouldLoadTechStack || !section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadTechStack(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, [isDesktopView, shouldLoadTechStack]);

  return (
    <div className="portfolio">
      <Navbar />
      <div className="portfolio-content">
        <Landing />
        <About />
        <WhatIDo />
        <GraphicGallery />
        <Photography />
        <VideoEditing />
        <Career />
        <Work />
        {isDesktopView && (
          <div className="techstack" ref={techStackRef}>
            <h2>My Techstack</h2>
            {shouldLoadTechStack && (
              <Suspense fallback={null}>
                <TechStack />
              </Suspense>
            )}
          </div>
        )}
        <Contact />
      </div>
    </div>
  );
};

export default MainContainer;
