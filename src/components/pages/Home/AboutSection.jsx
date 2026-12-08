
import { NavLink } from "react-router-dom";

import {
  ArrowRight,
  Sparkle,
  MagicWand,
  Star,
  ShootingStar,
} from "@phosphor-icons/react";

// Change this path to your actual transparent collage image
import kevoImage from "../../../assets/magician-collage.png";

const AboutSection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20 sm:py-24 lg:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-200/30 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-cyan-200/30 blur-[120px]" />

      <div className="pointer-events-none absolute right-1/3 top-10 h-40 w-40 rounded-full bg-yellow-100/40 blur-[80px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* ================= LEFT MAGIC COLLAGE ================= */}

          <div className="about-image relative mx-auto flex w-full max-w-[600px] items-center justify-center lg:mx-0">

            {/* Background Glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-purple-200/50 via-yellow-100/50 to-cyan-100/50 blur-[65px]" />

            {/* Outer Decorative Circle */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#A855F7]/25" />

            {/* Inner Golden Circle */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[77%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFD43B]/50" />

            {/* Decorative Ring */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[67%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2px] border-purple-100/60" />

            {/* Main Collage Image */}
            <div className="group relative z-10 w-full">

              <img
                src={kevoImage}
                alt="Silly Kevo - Magician and Entertainer"
                className="relative z-10 mx-auto block h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.035]"
              />

            </div>

            {/* Top Left Magic Badge */}
            <div className="absolute left-0 top-[14%] z-20 animate-[float_4s_ease-in-out_infinite] rounded-xl border border-purple-100 bg-white/95 px-4 py-3 shadow-[0_10px_35px_rgba(27,16,53,0.12)] backdrop-blur-md sm:-left-3">

              <div className="flex items-center gap-2.5">

                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFD43B] text-[#1B1035]">

                  <Sparkle size={20} weight="fill" />

                </div>

                <div>
                  <p className="text-xs font-extrabold text-[#1B1035]">
                    Making Magic Happen
                  </p>

                  <p className="mt-0.5 text-[10px] text-slate-500">
                    Magic • Fun • Entertainment
                  </p>
                </div>

              </div>

            </div>

            {/* Top Right Sparkle */}
            <div className="absolute right-[8%] top-[9%] z-20 flex h-12 w-12 animate-bounce items-center justify-center rounded-full bg-gradient-to-br from-[#FFD43B] to-[#F5AE20] text-[#1B1035] shadow-lg sm:h-14 sm:w-14">

              <Sparkle size={26} weight="fill" />

            </div>

            {/* Left Decorative Star */}
            <Star
              size={30}
              weight="fill"
              className="absolute left-[8%] top-[42%] z-20 animate-pulse text-[#A855F7]"
            />

            {/* Right Decorative Star */}
            <Star
              size={22}
              weight="fill"
              className="absolute right-[5%] top-[55%] z-20 text-[#FFD43B]"
            />

            {/* Shooting Star */}
            <ShootingStar
              size={34}
              weight="fill"
              className="absolute bottom-[25%] left-[9%] z-20 rotate-[-25deg] text-[#A855F7]"
            />

            {/* Bottom Left Floating Badge */}
            <div className="absolute bottom-[12%] left-[2%] z-20 flex items-center gap-3 rounded-xl border border-white bg-[#1B1035] px-4 py-3 shadow-[0_12px_35px_rgba(27,16,53,0.2)] sm:left-0">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD43B] text-[#1B1035]">

                <MagicWand size={23} weight="duotone" />

              </div>

              <div>
                <p className="text-sm font-extrabold text-white">
                  Silly Kevo
                </p>

                <p className="text-[11px] text-white/65">
                  Magician & Entertainer
                </p>
              </div>

            </div>

            {/* Bottom Right Decorative Star */}
            <div className="absolute bottom-[15%] right-[8%] z-20">

              <Sparkle
                size={28}
                weight="fill"
                className="animate-pulse text-[#FFD43B]"
              />

            </div>

            {/* Small Gold Dot */}
            <div className="absolute right-[20%] top-[32%] z-20 h-3 w-3 rounded-full bg-[#FFD43B] shadow-[0_0_15px_rgba(255,212,59,0.8)]" />

          </div>


          {/* ================= RIGHT CONTENT ================= */}

          <div className="about-content">

            {/* Section Label */}
            <div className="mb-5 flex items-center gap-3">

              <span className="h-[2px] w-9 bg-[#FFD43B]" />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B5CF6]">
                Biography
              </span>

              <Sparkle
                size={17}
                weight="fill"
                className="text-[#FFD43B]"
              />

            </div>

            {/* Heading */}
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#1B1035] sm:text-5xl lg:text-[58px]">

              Who We{" "}

              <span className="relative inline-block">

                <span className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#0891B2] bg-clip-text text-transparent">
                  Are
                </span>

                <span className="absolute -bottom-2 left-0 h-1 w-2/3 rounded-full bg-[#FFD43B]" />

              </span>

            </h2>

            {/* Subheading */}
            <h3 className="mt-8 max-w-lg text-xl font-semibold leading-relaxed text-[#1B1035] sm:text-2xl">

              Bringing Magic, Laughter & Unforgettable Memories to Every Celebration.

            </h3>

            {/* Description */}
            <p className="mt-5 text-sm leading-8 text-slate-500 sm:text-base">

              Silly Kevo, aka Kevin Emerson, started out in the entertainment
              field at a very young age. In the 5th grade and only 10 years
              old, he witnessed a magician present a magic show at his school
              assembly. Intrigued and fascinated by the magic being presented,
              he heard the magician say something at the end of his show that
              would forever change his life.

            </p>

            <p className="mt-4 text-sm leading-8 text-slate-500 sm:text-base">

              Since then, his passion for magic and entertainment has grown
              into a journey of creating wonderful experiences, bringing
              smiles and making every celebration truly special.

            </p>


            {/* Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="flex items-center gap-3 rounded-xl border border-purple-100 bg-purple-50/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A855F7] text-white">

                  <MagicWand size={23} weight="duotone" />

                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#1B1035]">
                    Magical Entertainment
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    Unique magical experiences
                  </p>
                </div>

              </div>


              <div className="flex items-center gap-3 rounded-xl border border-yellow-100 bg-yellow-50/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFD43B] text-[#1B1035]">

                  <Star size={23} weight="fill" />

                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#1B1035]">
                    Unforgettable Moments
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    Memories that last forever
                  </p>
                </div>

              </div>

            </div>


            {/* CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-5">

              <NavLink
                to="/about"
                className="group inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-[#FFD43B] to-[#F5AE20] px-8 py-4 text-sm font-bold text-[#1B1035] shadow-[0_8px_25px_rgba(255,212,59,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(255,212,59,0.35)]"
              >

                See More

                <ArrowRight
                  size={19}
                  weight="bold"
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />

              </NavLink>

              <div className="flex items-center gap-2">

                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0891B2]" />

                <span className="text-xs font-medium text-slate-500">
                  Let's Make Your Event Magical
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default AboutSection;
