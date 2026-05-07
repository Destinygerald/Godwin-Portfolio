import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

import gif1 from "/gifs/Whomi.gif";
import gif2 from "/gifs/CoinCircuit 2.gif";
import gif3 from "/gifs/Copy of Showreel.gif";
import gif4 from "/gifs/Diaspora.gif";
import gif5 from "/gifs/CoinCircuit (1).gif";
import gif6 from "/gifs/CashBridge.gif";

function WorkCard({ label, image_source }) {
  return (
    <div className="featured-work-card">
      <button className="featured-work-card-btn">
        <div>{label || "label"}</div>
        <div>⇗</div>
      </button>

      <img src={image_source} alt={label} />
    </div>
  );
}

export function Works() {
  const ref = useRef(null);

  useGSAP(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ref.current,
        start: "top 20%",
        // markers: true,
        toggleActions: "play none reverse reverse"
      }
    });

    timeline
      .from(".works-hdr", {
        fontSize: "6.8rem",
        duration: 0.8
      })
      .to(".works-hdr", {
        height: 32
      })
      .fromTo(
        ".works-txt-inner",
        {
          translateY: "100%"
        },
        {
          translateY: 0,
          duration: 0.4
        }
      );
  });

  return (
    <div className="works" ref={ref}>
      <div className="works-hdr">Featured Works</div>

      <div className="works-txt">
        <div className="works-txt-inner">
          Each project here represents a step forward. Different challenges.
          Different ideas. But one constant: the pursuit of better storytelling
          through motion.
        </div>
      </div>

      <div className="works-gallery">
        <WorkCard image_source={gif1} />
        <WorkCard image_source={gif2} />
        <WorkCard image_source={gif3} />
        <WorkCard image_source={gif4} />
        <WorkCard image_source={gif5} />
        <WorkCard image_source={gif6} />
      </div>
    </div>
  );
}
