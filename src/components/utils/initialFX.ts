import gsap from "gsap";
import { setAllTimeline } from "./GsapScroll";

export function initialFX() {
  setAllTimeline();
  const content = document.querySelectorAll(".hero-content > *");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.set(content, { clearProps: "all" });
    return;
  }

  gsap.fromTo(
    content,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: "power2.out",
    }
  );
}
