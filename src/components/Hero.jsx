import { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroVideo, smallHeroVideo } from "../utils";

const Hero = () => {
  const [videoSrc, setVideoSrc] = useState(
    window.innerWidth < 760 ? smallHeroVideo : heroVideo
  );

  const handleVideoSrcSet = () => {
    setVideoSrc(
      window.innerWidth < 760 ? smallHeroVideo : heroVideo
    );
  };

  useEffect(() => {
    handleVideoSrcSet();

    window.addEventListener("resize", handleVideoSrcSet);

    return () => {
      window.removeEventListener("resize", handleVideoSrcSet);
    };
  }, []);

  useGSAP(() => {
    gsap.to("#hero", {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: 0.5,
      ease: "power2.out",
    });

    gsap.to("#cta", {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: 1,
      ease: "power2.out",
    });
  }, []);

  return (
    <section className="relative w-full nav-height bg-black">
      <div className="flex h-5/6 w-full flex-col items-center justify-center">
        <p
          id="hero"
          className="hero-title opacity-0 translate-y-10"
        >
          iPhone 15 Pro
        </p>

        <div className="w-9/12 md:w-10/12">
          <video
            key={videoSrc}
            autoPlay
            muted
            playsInline
            className="pointer-events-none"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </div>
      </div>

      <div
        id="cta"
        className="flex flex-col items-center translate-y-20 opacity-0"
      >
        <a href="#highlights" className="btn">
          Buy
        </a>

        <p className="mt-1 text-xl font-normal">
          From $199/month or $999
        </p>
      </div>
    </section>
  );
};

export default Hero;