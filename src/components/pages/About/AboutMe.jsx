import { useLayoutEffect } from "react";
import {
  Sparkle,
  MagicWand,
  Balloon,
  Star,
  Trophy,
  BookOpen,
  PaintBrush,
  ArrowUpRight,
  Quotes,
} from "@phosphor-icons/react";

import { NavLink } from "react-router-dom";
import facepainters from "../../../assets/facepainters.png";

const AboutMe = () => {
  // Open the page from the top (banner), not at the previous page's scroll position.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const specialties = [
    {
      icon: MagicWand,
      title: "Magic Shows",
      subtitle: "Creating magical moments",
      color: "#A855F7",
      bg: "bg-purple-50",
    },
    {
      icon: Balloon,
      title: "Balloon Artistry",
      subtitle: "Creative balloon designs",
      color: "#F59E0B",
      bg: "bg-amber-50",
    },
    {
      icon: PaintBrush,
      title: "Facepainting",
      subtitle: "Colorful artistic experiences",
      color: "#0891B2",
      bg: "bg-cyan-50",
    },
    {
      icon: BookOpen,
      title: "Author",
      subtitle: "Sharing creative inspiration",
      color: "#A855F7",
      bg: "bg-purple-50",
    },
  ];

  const biography = [
    `Silly Kevo aka Kevin Emerson started out in the Entertainment field at a very young age. In the 5th grade and only 10 yrs old he witnessed a Magician present a Magic Show at his School Assembly. Intrigued and fascinated by the magic being presented he heard the Magician say something at the end of his show that would forever seal his fate. The Magician then said that if anyone was interested in learning to do magic tricks like himself then check out the magic number of 793.7 in the library. Needless to say, Little Kevo made a bee line rush straight to the school library the next time he got a chance and checked out all the books on magic!`,

    `Kevin kept studying the art form and in the mid 90's started performing Magic Professionally. He is a member of three magic clubs. The International Brotherhood of Magicians (IBM), The Society of American Magicians (SAM) and Co-Leader/Teacher of the Society of Young Magicians (SYM). He also was the Newsletter Editor of all three clubs at the same time! Later on he liked adding Comedy to his Magic Shows and joined several clown clubs. The World Association of Clowns (WCA), and the Clowns of America International (COAI). He created his clown character Kevo the Klown and performs for Children's Birthday Parties which are a hit with the younger ones!`,

    `Kevin has done Birthday Party Magic Shows, Gospel Themed Magic Shows, Library Magic Shows, or any Magic Show that can be placed where an audience can watch! With his Strolling Magic Close-Up he has entertained at cocktail/snack parties, the KC Zoo and even did Walk-Around Magic for Helzberg during their employee recognition dinner! He has his Silly Kevo the Magician character which is a hit with kids of all ages and Kevo the Magic Klown that is animated and full of hi-energy! Specializing in Childrens' Entertainment he was awarded as Best Performer in Children's Magic amongst his peers!`,

    `In the 6th Grade Kevin learned basic Balloon Twisting creating all kinds of fun animals. In the late 90's and early 2000's he saw an explosion of requests for Balloon Artistry and Balloon Twisting and thus filled the void with his own style of Balloon Creations! In 2007 he produced his own tutorial DVD on basic balloon twisting called "Kevo's Wacky Wubber Wascals" in collaboration with his Balloon Workshops to students willing to learn! Noticing a void of a Balloon Club he started The Greater Kansas City Balloon Jam to share with other Balloon Artists in 2012 and currently going! The balloon art form is ever expanding and growing - pun intentional!`,

    `In the early 2000's Kevin was approached about his skills in Facepainting. At the time, he had none. Through the encouraging words of his booking agents he began to learn and is now considered and hired as a quality Facepainter. For a brief period of time there was even a Facepainters Guild that he joined to share with other artists.`,

    `Around the mid 2000's Kevin started to be interested in Balloon Decor' with their Balloon Arches, Balloon Towers, and helium filled balloons which seemed to coalesce with Balloon Twisting! Now he is able to combine the two different fields to create symbiotic free-flowing works of asthetic colorful works of latex art! Oh the spaces that he will create!`,

    `In 2012 Kevin became an author. He wrote his book, "Kevo's Kool Kat Routines" for magicians, balloon twisters, and a few mimes thrown in (they were my 'silent partners') to help them in their quest for new ideas and thoughts about their craft and hopefully inspire them to continue to pursue the magic art form.`,
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#FCFAFF] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 top-[45%] h-96 w-96 rounded-full bg-cyan-200/30 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-yellow-100/30 blur-[110px]" />

      <div className="relative mx-auto max-w-[1250px]">

        {/* INTRO HEADER */}
        <div className="mb-16 text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-5 py-2.5 shadow-sm">

            <Sparkle
              size={16}
              weight="fill"
              className="text-[#F59E0B]"
            />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A855F7] sm:text-xs">
              The Story Behind The Magic
            </span>

          </div>

          <h2 className="text-4xl font-black tracking-tight text-[#1B1035] sm:text-5xl lg:text-6xl">

            Who{" "}

            <span className="bg-gradient-to-r from-[#A855F7] via-[#0891B2] to-[#A855F7] bg-clip-text text-transparent">
              We Are
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            A story of passion, creativity and a lifelong love for entertainment.
          </p>

          <div className="mx-auto mt-7 flex items-center justify-center gap-2">
            <span className="h-1 w-12 rounded-full bg-[#FFD43B]" />
            <span className="h-1 w-8 rounded-full bg-[#A855F7]" />
            <span className="h-1 w-4 rounded-full bg-[#0891B2]" />
          </div>

        </div>

        {/* FEATURE IMAGE SECTION */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Image Composition */}
          <div className="relative mx-auto w-full max-w-[520px]">

            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-tl-[35px] border-l-[3px] border-t-[3px] border-[#A855F7]" />

            <div className="absolute -bottom-5 -right-5 h-28 w-28 rounded-br-[35px] border-b-[3px] border-r-[3px] border-[#FFD43B]" />

            <div className="relative overflow-hidden rounded-[30px] bg-white p-2 shadow-[0_25px_70px_rgba(27,16,53,0.12)]">

              <img
                src={facepainters}
                alt="Magic performance"
                className="h-[380px] w-full rounded-[24px] object-cover sm:h-[480px]"
              />

              <div className="absolute inset-x-2 bottom-2 rounded-b-[24px] bg-gradient-to-t from-[#1B1035]/90 to-transparent px-7 pb-7 pt-20">

                <div className="flex items-center gap-3">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFD43B] text-[#1B1035]">
                    <MagicWand size={25} weight="duotone" />
                  </div>

                  <div>
                    <p className="text-lg font-extrabold text-white">
                      Silly Kevo
                    </p>

                    <p className="text-xs text-white/70">
                      Magician & Entertainer
                    </p>
                  </div>

                </div>

              </div>

            </div>

            {/* Floating Experience Card */}
            <div className="absolute -right-3 top-10 rounded-2xl border border-purple-100 bg-white px-5 py-4 shadow-xl sm:-right-8">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-[#F59E0B]">
                  <Star size={24} weight="fill" />
                </div>

                <div>
                  <p className="text-2xl font-black text-[#1B1035]">
                    25+
                  </p>

                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Years Experience
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Intro Text */}
          <div>

            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A855F7]">
              Meet The Entertainer
            </span>

            <h3 className="mt-4 text-3xl font-black leading-tight text-[#1B1035] sm:text-4xl">

              A Little Boy's Dream,

              <span className="mt-2 block bg-gradient-to-r from-[#A855F7] to-[#0891B2] bg-clip-text text-transparent">
                A Lifetime Of Magic.
              </span>

            </h3>

            <p className="mt-6 text-sm leading-8 text-slate-600 sm:text-base">
              {biography[0]}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <NavLink
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#A855F7] to-[#7C3AED] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-purple-200 transition-all duration-300 hover:-translate-y-1"
              >
                Get In Touch

                <ArrowUpRight
                  size={17}
                  weight="bold"
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </NavLink>

            </div>

          </div>

        </div>

        {/* SPECIALTIES */}
        <div className="mt-24">

          <div className="mb-9 text-center">

            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A855F7]">
              What I Do
            </span>

            <h3 className="mt-3 text-3xl font-black text-[#1B1035] sm:text-4xl">
              Creativity Meets{" "}
              <span className="text-[#A855F7]">Entertainment</span>
            </h3>

          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

            {specialties.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-purple-100 bg-white p-5 text-center shadow-[0_8px_30px_rgba(27,16,53,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-[0_18px_40px_rgba(168,85,247,0.12)] sm:p-7"
                >

                  <div
                    className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg} transition-transform duration-300 group-hover:rotate-6`}
                  >
                    <Icon
                      size={28}
                      weight="duotone"
                      style={{ color: item.color }}
                    />
                  </div>

                  <h4 className="mt-5 text-sm font-extrabold text-[#1B1035] sm:text-base">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-xs text-slate-500">
                    {item.subtitle}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

        {/* COMPLETE BIOGRAPHY */}
        <div className="mt-24">

          <div className="mb-10">

            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A855F7]">
              The Journey
            </span>

            <h3 className="mt-3 text-3xl font-black text-[#1B1035] sm:text-4xl">
              More Than Just{" "}
              <span className="bg-gradient-to-r from-[#A855F7] to-[#0891B2] bg-clip-text text-transparent">
                Magic
              </span>
            </h3>

          </div>

          <div className="relative">

            <div className="absolute bottom-0 left-[17px] top-0 w-[2px] bg-gradient-to-b from-[#A855F7] via-[#FFD43B] to-[#0891B2] sm:left-[25px]" />

            <div className="space-y-7">

              {biography.slice(1).map((paragraph, index) => (

                <div
                  key={index}
                  className="relative pl-12 sm:pl-16"
                >

                  <div className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#FCFAFF] bg-gradient-to-br from-[#A855F7] to-[#0891B2] text-white shadow-md sm:h-12 sm:w-12">

                    <Sparkle size={17} weight="fill" />

                  </div>

                  <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-[0_8px_30px_rgba(27,16,53,0.04)] transition-all duration-300 hover:border-purple-200 hover:shadow-[0_15px_35px_rgba(168,85,247,0.08)] sm:p-8">

                    <p className="text-sm leading-8 text-slate-600 sm:text-base">
                      {paragraph}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* GRATITUDE MESSAGE */}
        <div className="relative mt-24 overflow-hidden rounded-[30px] bg-gradient-to-br from-[#1B1035] via-[#302052] to-[#1B1035] px-7 py-14 text-center shadow-[0_25px_70px_rgba(27,16,53,0.16)] sm:px-14 sm:py-16">

          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#A855F7]/20 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#0891B2]/20 blur-[90px]" />

          <div className="pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#A855F7] via-[#FFD43B] to-[#67E8F9]" />

          <div className="relative z-10">

            <Quotes
              size={42}
              weight="fill"
              className="mx-auto text-[#FFD43B]"
            />

            <h3 className="mt-6 text-2xl font-black text-white sm:text-3xl">
              A Little Wonder Goes A Long Way!
            </h3>

            <p className="mx-auto mt-6 max-w-4xl text-sm leading-8 text-white/80 sm:text-lg sm:leading-9">
              I am grateful for all the talents, skills, and gifts that I have been given to by my Lord God who reigns in Heaven and on Earth and my hope and pleasure is that I may share a small piece of the wonder with YOU!
            </p>

            <div className="mt-8 flex items-center justify-center gap-3">

              <span className="h-[2px] w-12 bg-[#FFD43B]" />

              <Star
                size={17}
                weight="fill"
                className="text-[#FFD43B]"
              />

              <span className="h-[2px] w-12 bg-[#A855F7]" />

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#A855F7] via-[#FFD43B] to-[#67E8F9]" />

    </section>
  );
};

export default AboutMe;