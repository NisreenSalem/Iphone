import { Html, useProgress } from "@react-three/drei";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const Loader = () => {
  const { progress } = useProgress();

  const container = useRef(null);

  useGSAP(() => {
    if (!container.current) return;

    gsap.from(".loader-ring", {
      scale: 0,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(1.7)",
    });

    gsap.to(".loader-ring", {
      rotate: 360,
      repeat: -1,
      duration: 2,
      ease: "none",
    });

    gsap.to(".loading-text", {
      opacity: 0.5,
      repeat: -1,
      yoyo: true,
      duration: 0.8,
    });
  }, { scope: container });

  return (
    <Html center>
      <div
        ref={container}
        className="flex flex-col items-center gap-6"
      >
        <div className="loader-ring w-20 h-20 rounded-full border-4 border-white/20 border-t-white" />

        <p className="loading-text text-white text-lg font-semibold">
          {progress.toFixed(0)}%
        </p>

        <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </Html>
  );
};

export default Loader;