import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
gsap.registerPlugin(ScrollTrigger);

import gif1 from "/gifs/Whomi.gif";
import gif2 from "/gifs/CoinCircuit 2.gif";
import gif3 from "/gifs/Copy of Fidelity Get Alert In A Million.gif";
import gif4 from "/gifs/Diaspora.gif";
import gif5 from "/gifs/CoinCircuit (1).gif";
import gif6 from "/gifs/Bitcoin_Cash.gif";

import gif7 from "/gifs/Ar.gif";
import gif8 from "/gifs/ai-vid-1.gif";
import gif9 from "/gifs/Go Dark.gif";
import gif10 from "/gifs/Script.gif";
import gif11 from "/gifs/ai-vid-2.gif";
import gif12 from "/gifs/ai-vid-3.gif";
import gif13 from "/gifs/KOVA.gif";

import gif14 from "/gifs/Free Claude Skill.gif";
import gif15 from "/gifs/My secret outreach.gif";
import gif16 from "/gifs/good money with video editing.gif";
import gif17 from "/gifs/saas_explainer_video (360p).gif";
import gif18 from "/gifs/DaVinci Resolve.gif";

import img1 from "/images/video-covers/whomi.png";
import img2 from "/images/video-covers/coincircuit_2.png";
import img3 from "/images/video-covers/fid.png";
import img4 from "/images/video-covers/Disapora.png";
import img5 from "/images/video-covers/coincircuit_1.png";
import img6 from "/images/video-covers/Bitcoin_Cash.png";
import img7 from "/images/video-covers/Ar.png";
import img8 from "/images/video-covers/ai-1.png";
import img9 from "/images/video-covers/dark.png";
import img10 from "/images/video-covers/script.png";
import img11 from "/images/video-covers/ai-2.png";
import img12 from "/images/video-covers/ai-3.png";
import img13 from "/images/video-covers/KOVA.png";

import img14 from "/images/video-covers/Free Claude Skill.png";
import img15 from "/images/video-covers/My secret outreach.png";
import img16 from "/images/video-covers/good money with video editing.png";
import img17 from "/images/video-covers/saas_explainer_video (360p).png";
import img18 from "/images/video-covers/DaVinci Resolve.png";

import { BsX } from "react-icons/bs";

const WORKS_LIST = [
  {
    image: img13,
    video: gif13,
    uri: "https://drive.google.com/file/d/1CoLXpgt2cBW4wGeRlM2B_G9mCGyTuQ6w/preview?autoplay=1",
    type: 1
  },
  {
    image: img11,
    video: gif11,
    uri: "https://drive.google.com/file/d/1vd47pmeaHzdTQa_ALV7OzZWgP9FvhVc_/preview?autoplay=1",
    type: 3
  },
  {
    image: img8,
    video: gif8,
    uri: "https://drive.google.com/file/d/1nSjpk3L6tjy_hazCgAoD3zTMst9Zk-DO/preview?autoplay=1",
    type: 3
  },
  {
    image: img12,
    video: gif12,
    uri: "https://drive.google.com/file/d/1vd47pmeaHzdTQa_ALV7OzZWgP9FvhVc_/preview?autoplay=1",
    type: 3
  },
  {
    image: img7,
    video: gif7,
    uri: "https://drive.google.com/file/d/1nBcKNc9ONHAQqiNnUvgDRYQmbCsZZhi1/preview?autoplay=1",
    type: 1
  },
  {
    image: img1,
    video: gif1,
    uri: "https://drive.google.com/file/d/1V-k4FxeWCI2PlthcdXgtwSn_huRloMpc/preview?autoplay=1",
    type: 1
  },
  {
    image: img2,
    video: gif2,
    uri: "https://drive.google.com/file/d/1ExryLBHrHc7n7zm77vA9gh0FIrWqbDyx/preview?autoplay=1",
    type: 1
  },
  {
    image: img3,
    video: gif3,
    uri: "https://drive.google.com/file/d/1MIru1Y0U6pR-Qbj19chBiiktMYlL3PsZ/preview?autoplay=1",
    type: 1
  },
  {
    image: img4,
    video: gif4,
    uri: "https://drive.google.com/file/d/1Ne3OwCvWNRLH0-wTa9Hp00F0q_gkTrux/preview?autoplay=1",
    type: 1
  },
  {
    image: img5,
    video: gif5,
    uri: "https://drive.google.com/file/d/1kUWl17uaIBrZdWgFMIhhmzoHeZc2FMGN/preview?autoplay=1",
    type: 1
  },
  {
    image: img6,
    video: gif6,
    uri: "https://drive.google.com/file/d/1x30022cib6LiITyRIVI8bC8Z3b4UU5WY/preview?autoplay=1",
    type: 1
  },
  {
    image: img9,
    video: gif9,
    uri: "https://drive.google.com/file/d/1YBHMTPT0ppq9UjDTx_bWX8h9YjJWntOG/preview?autoplay=1",
    type: 1
  },
  {
    image: img10,
    video: gif10,
    uri: "https://drive.google.com/file/d/1GphOP3FrXLq7xjGXYwinYDcXJF7AQ9U-/preview?autoplay=1",
    type: 1
  },

  {
    image: img14,
    video: gif14,
    uri: "https://drive.google.com/file/d/1rQnNz_UrhsdtZAtyYBtGVprrTo82XsBw/preview?autoplay=1",
    type: 2
  },
  {
    image: img15,
    video: gif15,
    uri: "https://drive.google.com/file/d/1EqM3jZW7hLi2SwQVPmLgawM-PEimSROS/preview?autoplay=1",
    type: 2
  },
  {
    image: img16,
    video: gif16,
    uri: "https://drive.google.com/file/d/1BnfVSacteo3lqN91etk9m75RCI0oh4lN/preview?autoplay=1",
    type: 2
  },
  {
    image: img17,
    video: gif17,
    uri: "https://drive.google.com/file/d/1xgLTh74Cv0kOXX_C_SRZ-icDpYzVFtQM/preview?autoplay=1",
    type: 1
  },
  {
    image: img18,
    video: gif18,
    uri: "https://drive.google.com/file/d/12ss3_208MrJB1Ba36ipw-2a8e-rFhXdn/preview?autoplay=1",
    type: 2
  }
];

function WorkCard({ label, image_source, handleClick, uri, cover }) {
  return (
    <div className="featured-work-card" onClick={() => handleClick(uri, cover)}>
      {/* <button
        className="featured-work-card-btn"
        onClick={() => handleClick(uri, cover)}
      >
        <div>{label || "label"}</div>
        <div>⇗</div>
      </button> */}

      <img src={image_source} alt={label} />
    </div>
  );
}

function VideoFrame({ selectedUri, exit }) {
  const [loading, setLoading] = useState(true);

  return (
    <div className="display-screen">
      <div className="display-screen-inner">
        {loading && (
          <img
            src={selectedUri.cover}
            alt="Video Cover"
            className="video-cover"
          />
        )}

        <iframe
          src={selectedUri.uri}
          width="100%"
          height="100%"
          title="Video"
          allow="autoplay"
          loading="lazy"
          allowFullScreen
          onLoad={() => setLoading(false)}
        />
      </div>

      <div className="display-screen-exit" onClick={exit}>
        <BsX />
      </div>
    </div>
  );
}

export function Works() {
  const [selectedUri, setSelectedUri] = useState({ uri: "", cover: "" });
  const [filterId, setFilterId] = useState(0);
  const ref = useRef(null);

  useGSAP(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ref.current,
        start: "top 20%",
        // markers: true,
        toggleActions: "play none none none"
      },
      onComplete: () => ScrollTrigger.refresh()
    });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 720px)", () => {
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
    }).add("(max-width: 720px)", () => {
      timeline
        .from(".works-hdr", {
          fontSize: "3.8rem",
          duration: 0.8
        })
        .to(".works-hdr", {
          height: 20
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
  });

  function handleClick(uri, cover) {
    setSelectedUri({ uri, cover });
  }

  function exit() {
    setSelectedUri({ uri: "", cover: "" });
  }

  function handleFilter(id) {
    const _id = id % 4;
    setFilterId(_id);

    document
      .querySelector(".works-filter-selector")
      .style.setProperty("left", `${_id * 25}%`);
  }

  return (
    <div className="works" ref={ref}>
      <div className="works-hdr">Featured Works</div>

      {/* <div className="work-hdr-filter">
        <button>All</button>
        <button>Motion Design</button>
        <button>Ai Video</button>
        <button></button>
      </div> */}

      <div className="works-txt">
        <div className="works-txt-inner">
          Each project here represents a step forward. Different challenges.
          Different ideas. But one constant: the pursuit of better storytelling
          through motion.
        </div>
      </div>

      <div className="works-filter-cover">
        <div className="works-filter">
          <div onClick={() => handleFilter(0)} className="works-filter-item">
            All
          </div>
          <div onClick={() => handleFilter(1)} className="works-filter-item">
            Motion
          </div>
          <div onClick={() => handleFilter(2)} className="works-filter-item">
            Video Edit
          </div>
          <div onClick={() => handleFilter(3)} className="works-filter-item">
            AI Videos
          </div>

          <div className="works-filter-selector" />
        </div>
      </div>

      <div className="works-gallery">
        {WORKS_LIST.map((work, i) => {
          if (filterId > 0 && filterId == work.type) {
            return (
              <WorkCard
                image_source={work.image}
                cover={work.video}
                uri={work.uri}
                key={i}
                handleClick={handleClick}
              />
            );
          }
          if (filterId == 0) {
            return (
              <WorkCard
                image_source={work.image}
                cover={work.video}
                uri={work.uri}
                key={i}
                handleClick={handleClick}
              />
            );
          }
        })}
      </div>

      {selectedUri.uri && <VideoFrame selectedUri={selectedUri} exit={exit} />}
    </div>
  );
}
