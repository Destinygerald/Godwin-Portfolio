import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { useGSAP } from "@gsap/react";
import image1 from "/images/Godwin_dine_sm.webp";
import image2 from "/images/Godwin_play_sm.webp";
import image3 from "/images/Godwin_work_sm.webp";

export function About() {
  useGSAP(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".home-page-about",
        start: "top 50%",
        // markers: true,
        toggleActions: "play none none reverse"
      }
    });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 720px)", () => {
      timeline.from(".home-page-about-image-card", {
        transform: "rotate(0deg) translateX(0px) translateY(0px)"
      });
    }).add("(max-width: 720px)", () => {
      timeline.from(".home-page-about-image-card", {
        transform: "translateY(0px)"
      });
    });
  });

  return (
    <div className="home-page-about">
      <div className="home-page-about-text">
        I didn’t start with motion. I started with curiosity. <br />
        Breaking things down. Watching how light hits a surface. How timing
        changes everything. How a single cut can shift emotion. <br />
        What began as experimentation became obsession. <br />
        Every project became a lesson — not just in technique, but in
        storytelling. <br />
      </div>

      <div className="home-page-about-images">
        <div className="home-page-about-image-card">
          <img src={image3} alt="my-image" />
        </div>
        <div className="home-page-about-image-card">
          <img src={image1} alt="my-image" />
        </div>
        <div className="home-page-about-image-card">
          <img src={image2} alt="my-image" />
        </div>
      </div>
    </div>
  );
}
