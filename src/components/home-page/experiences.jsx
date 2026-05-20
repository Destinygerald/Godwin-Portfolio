import { useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// gsap.registerPlugin(ScrollTrigger);

function Separator() {
  const ref = useRef();

  // useGSAP(() => {
  //   gsap.fromTo(
  //     ".separator-ball",
  //     {
  //       scale: 0
  //     },
  //     {
  //       scale: 1,
  //       scrollTrigger: {
  //         trigger: ref.current,
  //         start: "top 60%"
  //         // markers: true
  //         // scrub: 0.8
  //       }
  //     }
  //   );
  // });

  return (
    <div className="experiences-separator" ref={ref}>
      <div class="separator-ball" />
      <div class="separator-line" />
    </div>
  );
}

export function Experiences() {
  return (
    <div className="experiences">
      <div className="experiences-hdr">My Work Experiences</div>

      <div className="experiences-main">
        <div className="experiences-main-title">
          <span>The Hook Creative Agency</span>
          <span>Sept 2024 - Present</span>
        </div>
        <div className="experiences-main-cnt">
          <Separator />

          <div className="experiences-main-text">
            <span>Senior Executive, Motion Designer</span>
            <div>
              <ul>
                <li>
                  Designed and animated engaging motion graphics for Lush Hair
                  Nigeria’s major campaigns, bringing brand stories to life
                  across digital and social platforms.
                </li>
                <li>
                  Produced high-performing video ads and social content tailored
                  to each brand’s audience.
                </li>
                <li>
                  Directed visual storytelling, animation style, and brand
                  consistency across campaigns.
                </li>
                <li>
                  Built motion templates and systems to streamline production
                  and maintain quality.
                </li>
                <li>
                  Used AI to create dynamic, on-brand motion graphics and 3D
                  visuals for Hennessy, streamlining production and boosting
                  storytelling.
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/*  */}
        <div className="experiences-main-title">
          <span>360 Branding Agency</span>
          <span>Sept 2025 - Jan 20</span>
        </div>
        <div className="experiences-main-cnt">
          <Separator />

          <div className="experiences-main-text">
            <span>Creative Designer</span>
            <div>
              <ul>
                <li>
                  I ensured brand consistency across all animated content while
                  introducing modernmotion styles.
                </li>
                <li>
                  I translated campaign ideas into dynamic video assets for
                  digital and social platforms.
                </li>
                <li>
                  I collaborated with creative and marketing teams to deliver
                  visually compelling storytelling.
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/*  */}
        <div className="experiences-main-title">
          <span>Freelance Contract</span>
          <span>Jan 2026 - Feb 2026</span>
        </div>
        <div className="experiences-main-cnt">
          <Separator />

          <div className="experiences-main-text">
            <span>Motion Designer</span>
            <div>
              <ul>
                <li>
                  I developed a custom logo animation that enhanced the client’s
                  brand identity and createda strong visual first impression
                  across digital platforms.
                </li>
                <li>
                  I crafted smooth, modern motion transitions that aligned with
                  the client’s brandpersonality and ensured consistency across
                  all video content.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/*  */}
        <div className="experiences-main-title">
          <span>Freelance Contract</span>
          <span>Oct 2025 - Nov 2025</span>
        </div>
        <div className="experiences-main-cnt">
          <Separator />

          <div className="experiences-main-text">
            <span>Video Editor</span>
            <div>
              <ul>
                <li>
                  Edited raw footage into a polished, engaging final video
                  aligned with the client’s vision and brandtone.
                </li>
                <li>
                  Enhanced the video with clean cuts, sound design, color
                  correction, and smooth transitions.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
