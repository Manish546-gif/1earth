import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import BlankImg from "../assets/BlankImg.jpg"; // Ensure you have an image to display
import { ScrollTrigger } from "gsap/ScrollTrigger";

function Blank() {
  const parent = useRef(null);
  const videodiv = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const animation = gsap.to(videodiv.current, {
      scrollTrigger: {
        trigger: parent.current,
        start: "0 0",
        end: "+=100%",
        pin: true,
        scrub: 1,
      },
      width: "90%",
      height: "85%",
      ease: "power4.out",
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
  return (
    <div
      ref={parent}
      className="w-full h-[100vh]  overflow-hidden relative bg-black "
    >
      <div
        ref={videodiv}
        className="w-40 sm:w-96  overflow-hidden absolute aspect-video  rounded-lg top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <img src={BlankImg} alt="" />
      </div>
      <div className="overlay absolute w-full h-full  text-white flex flex-col justify-between py-20">
      </div>
    </div>
  );
}

export default Blank;
