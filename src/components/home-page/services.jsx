import display_image from "/gifs/Diaspora.gif";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function Services() {
  const ref = useRef();
  const card1Ref = useRef();
  const card2Ref = useRef();
  const card3Ref = useRef();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // For PC
    mm.add("(min-width: 720px)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 20%",
          // markers: true,
          toggleActions: "play none none reverse"
        }
      });

      timeline
        .fromTo(
          ".home-page-services-hdr-text",
          {
            y: "100%"
          },
          {
            y: 0
          }
        )
        .to(".service-display-card", {
          scale: 0.85,
          duration: 0.4
        })
        .to(".service-display-card-inner", {
          rotateY: 180,
          stagger: 0.1,
          duration: 0.4
        })
        .to(".service-display-card", {
          borderRadius: 12,
          overflow: "clip",
          duration: 0.2
        })
        .addLabel("syncPoint")
        .to(
          card1Ref.current,
          {
            rotate: -15,
            translateX: 40,
            translateY: -30,
            transformOrigin: "right bottom"
          },
          "syncPoint"
        )
        .to(
          card3Ref.current,
          {
            rotate: 15,
            translateX: -40,
            translateY: -30,
            transformOrigin: "left bottom"
          },
          "syncPoint"
        );
    })
      // For Mobile
      .add("(max-width: 720px)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top 20%",
            // markers: true,
            toggleActions: "play none none reverse"
          }
        });

        timeline
          .fromTo(
            ".home-page-services-hdr-text",
            {
              y: "100%"
            },
            {
              y: 0
            }
          )
          .to(".service-display-card", {
            scale: 0.85,
            duration: 0.4
          })
          .to(".service-display-card-inner", {
            rotateY: 180,
            stagger: 0.1,
            duration: 0.4
          })
          .to(".service-display-card", {
            borderRadius: 12,
            overflow: "clip",
            duration: 0.2
          })
          .addLabel("syncPoint")
          .to(
            card1Ref.current,
            {
              rotate: -8,
              translateX: 30,
              // translateY: -30,
              transformOrigin: "left bottom"
            },
            "syncPoint"
          )
          .to(
            card3Ref.current,
            {
              rotate: 8,
              translateX: 30,
              // translateY: -30,
              transformOrigin: "left bottom"
            },
            "syncPoint"
          );
      });
  });

  return (
    <div className="home-page-services" ref={ref}>
      <div className="home-page-services-hdr">
        <div className="home-page-services-hdr-text">
          Crafting Stories where Rhythm, Emotion and Design collide.
        </div>
      </div>

      <div className="home-page-services-display">
        <div className="home-page-services-display-inner">
          <div className="service-display-card" ref={card1Ref}>
            <div className="service-display-card-inner">
              <div className="service-display-card-front">
                <img src={display_image} alt="display_image" />
              </div>
              <div className="service-display-card-back">
                <div className="service-display-card-back-icon"></div>
                <div className="service-display-card-back-hdr">
                  Motion Design
                </div>
                <div className="service-display-card-back-txt">
                  As a motion designer, I learned to build rhythm.
                </div>
              </div>
            </div>
          </div>

          <div className="service-display-card" ref={card2Ref}>
            <div className="service-display-card-inner">
              <div className="service-display-card-front">
                <img src={display_image} alt="display_image" />
              </div>
              <div className="service-display-card-back">
                <div className="service-display-card-back-icon"></div>
                <div className="service-display-card-back-hdr">
                  Video Editing
                </div>
                <div className="service-display-card-back-txt">
                  As a video editor, I learned control.
                </div>
              </div>
            </div>
          </div>

          <div className="service-display-card" ref={card3Ref}>
            <div className="service-display-card-inner">
              <div className="service-display-card-front">
                <img src={display_image} alt="display_image" />
              </div>
              <div className="service-display-card-back">
                <div className="service-display-card-back-icon"></div>
                <div className="service-display-card-back-hdr">
                  AI Video Creator
                </div>
                <div className="service-display-card-back-txt">
                  As a visual director, I learned to see the bigger picture.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
