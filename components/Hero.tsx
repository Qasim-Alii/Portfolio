import { FaLocationArrow } from "react-icons/fa6";

import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden pb-20 pt-44 md:pt-52">
      <div className="pointer-events-none absolute inset-0 z-0">
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
        <div className="absolute inset-0 bg-black-100 bg-grid-white/[0.05]" />
        <div className="absolute inset-0 bg-black-100 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl justify-center px-5 sm:px-10 my-20">
        <div className="w-full max-w-5xl flex flex-col items-center justify-center">
          <p className="uppercase tracking-[0.2em] text-xs text-center text-purple font-medium max-w-90">
            Dynamic Web Magic with Modern JavaScript
          </p>

          <TextGenerateEffect
            words="Transforming Concepts into Seamless User Experiences"
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
          />

          <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl text-white-200">
            Hi! I&apos;m Qasim Ali, a FullStack Developer based in Karachi,
            Pakistan.
          </p>

          <MagicButton
            title="Show my work"
            icon={<FaLocationArrow />}
            position="right"
            href="#about"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
