import profile_picture from "/images/profile.jpg";
import { CloudSvg } from "../ui/cloud.jsx";
import { useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// cubic-bezier(1,-0.15, 0.42, 1.27)
function ThoughtCloud() {
  useGSAP(() => {
    gsap
      .timeline({
        repeat: -1,
        repeatDelay: 2
      })
      .add("start")
      .to("#cloud-ball-2", {
        opacity: 1,
        ease: "bounce.out",
        duration: 0.25
      })
      .to("#cloud-ball-1", {
        opacity: 1,
        ease: "bounce.out",
        duration: 0.25
      })
      .to("#cloud", {
        opacity: 1,
        ease: "bounce.out",
        duration: 0.5
      })
      .add("mid")
      .to(".loading-balls", {
        opacity: 1,
        ease: "bounce.out",
        duration: 0.5
      })
      .to(".loading-balls", {
        delay: 1.2,
        opacity: 0,
        ease: "bounce.out",
        duration: 0.5
      })
      .to(".loading-text-inner", {
        opacity: 1,
        ease: "bounce.out",
        duration: 1.2,
        stagger: 0.04
      })
      .to(".loading-text-inner, #cloud, #cloud-ball-1, #cloud-ball-2", {
        delay: 0.8,
        opacity: 0
      });
  });

  return (
    <div className="thought-cloud">
      <CloudSvg _id="cloud" />
      <div id="cloud-ball-1" />
      <div id="cloud-ball-2" />

      <div className="loading-text">
        {"Let's Connect".split("").map((text) => (
          <span className="loading-text-inner">{text}</span>
        ))}
      </div>
      <div className="loading-balls">
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}

export function Banner() {
  function text_writing() {
    const splitText = document
      .querySelector(".home-page-banner-text")
      .textContent.split("")
      .map((i) => `<span class="split-text-letter">${i}</span>`);
    document.querySelector(".home-page-banner-text").innerHTML =
      splitText.join("");

    gsap.fromTo(
      ".split-text-letter",
      {
        opacity: 0.1
      },
      {
        opacity: 1,
        stagger: 0.04
      }
    );
  }

  useEffect(() => {
    text_writing();
  });

  return (
    <div className="home-page-banner">
      <div className="home-page-banner-img">
        <div className="home-page-banner-img-inner">
          <img src={profile_picture} alt="profile image" />
        </div>

        <ThoughtCloud />
      </div>
      <div className="home-page-banner-text">
        “ I don’t just move visuals
        <br /> — I move perspective.
      </div>

      <a href="/pdf/Godwin_CV.pdf" download="Godwin CV.pdf">
        Hire Me ↗
      </a>
    </div>
  );
}
