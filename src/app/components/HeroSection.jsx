"use client";

import { useState } from "react";
import MarriageCountdown from "./MarriageCountdown";
import ScratchText from "./ScratchText";
import Events from "./Events";

export default function HeroSection() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col overflow-x-clip"
    >
      {/* BACKGROUND */}
      <div
        className=" absolute inset-0 z-0 w-full
    bg-[#faf4e8]
     bg-[url('/assets/mobile_hero_bg3.webp')]
   lg:bg-[url('/assets/hero_bg2.webp')]
    bg-top bg-no-repeat
    bg-[length:100%_auto]
    lg:bg-[length:100%_auto]"
      />

      <div className="relative z-10 flex w-full flex-1 flex-col items-center  pt-6 md:pt-10">
        <div className="mt-0 flex flex-col items-center text-center md:mt-8 lg:mt-12"></div>
        <div className="mt-2 flex flex-col items-center text-center md:mt-10 lg:mt-14">
          <img
            src="/assets/logo.png"
            alt="Wedding Logo"
            className="w-[80px] sm:w-[65px] md:w-[90px] lg:w-[150px]"
          />
        </div>

        <div className="flex flex-col items-center justify-center gap-4 mt-10">
          <img
            src="/assets/aum.png"
            alt="Wedding Logo"
            className="mt-60 w-[60px] sm:w-[65px] md:w-[90px] lg:w-[150px]"
          />

          <p className="eb-garamond text-[#B35800] text-[18px] md:text-[18px] leading-none">
            With the heavenly blessings of God
          </p>
          <div className="w-[30%] h-[1px] bg-[#B35800] mx-auto my-4" />

          <p className="eb-garamond text-[#B35800] text-[26px] md:text-[28px] tracking-[0.14em] leading-none font-semibold">
            Sharma Family
          </p>

          <p className="eb-garamond text-[#B35800] text-[20px] md:text-[20px] uppercase tracking-[0.14em] leading-none font-semibold mt-6">
            Invites
          </p>

          <p className="eb-garamond text-[#B35800] text-[18px] md:text-[8px]  leading-none my-6">
            You to join us in the wedding celebrations of
          </p>

          {/* <p className="parisienne-regular text-[#B35800] text-[42px] leading-none text-center">
            Nipunn khurana
          </p> */}
          {/* <img
            src="/assets/Nipunname.png"
            alt="Nipunn Khurana"
            className="w-[240px] md:w-[300px] object-contain mx-auto"
          /> */}
          <img
            src="/assets/muskaanname.png"
            alt="Muskaan Sharma"
            className="w-[240px] md:w-[300px] object-contain mx-auto"
          />

          <p className="eb-garamond text-[#B35800] text-[38px] -mt-3 leading-none">&</p>

          {/* <p className="parisienne-regular text-[#B35800] text-[42px] leading-none text-center">
            Muskaan Sharma
          </p> */}
          {/* <img
            src="/assets/muskaanname.png"
            alt="Muskaan Sharma"
            className="w-[240px] md:w-[300px] h-auto object-contain mx-auto"
          /> */}
          <img
            src="/assets/Nipunname.png"
            alt="Nipunn Khurana"
            className="w-[240px] md:w-[300px] h-auto object-contain mx-auto"
          />
        </div>
        <div className=" flex flex-col items-center justify-center bg-[url('/assets/scratch_bg.webp')] bg-cover bg-center bg-no-repeat h-40 w-92 pt-4 mt-16">
          <p className="font-['Cormorant_Garamond'] text-[#693b07] text-[16px] md:text-[20px] uppercase tracking-[1px] leading-none font-semibold">
            Scratch to Reveal
          </p>

          <ScratchText onReveal={() => setRevealed(true)} />
        </div>

        {revealed && (
          <div className="countdown-fade-in">
            <MarriageCountdown />
          </div>
        )}
        <img
          src="/assets/khurana_hero_bottom.webp"
          alt="Wedding Logo"
          className="w-full mt-6"
        />

        <Events />
      </div>
    </section>
  );
}
