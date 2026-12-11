import { useEffect, useLayoutEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  X,
  Sparkle,
  MagicWand,
  Balloon,
  PaintBrush,
  Palette,
  SmileyWink,
  MaskHappy,
  Star,
  CheckCircle,
} from "@phosphor-icons/react";
import { Link } from "react-router-dom";

import magicians from "../../../assets/magicians.png";
import balloonArtists from "../../../assets/balloon-artists.png";
import facepainters from "../../../assets/facepainters.png";
import strollingMagic from "../../../assets/strolling-magic.png";
import visualStorytellers from "../../../assets/visual-storytellers.png";
import clowns from "../../../assets/clowns.png";
import partyCharacters from "../../../assets/party-characters.png";

// Change this number to control card description length.
const DESCRIPTION_WORD_LIMIT = 24;

const getShortDescription = (text) => {
  const words = text.trim().split(/\s+/);

  if (words.length <= DESCRIPTION_WORD_LIMIT) {
    return text;
  }

  return `${words.slice(0, DESCRIPTION_WORD_LIMIT).join(" ")}...`;
};

const services = [
  {
    id: 1,
    title: "We Offer Magicians",
    description:
      "For Children's Birthday Parties you may want to book Kevo the Magic Klown who is perfect for children aged 3-7 yrs old. A high-energy show along with an animated Clown is sure to be a hit with the youngsters! We advise Silly Kevo the Magician for kids 8 years old and up. He brings nonsense and comic fun to the older kids while still injecting wonder and mystery in his Magic Shows. For the older kids tween, teens, and adults, Kevo brings unforgettable moments.",
    image: magicians,
    icon: MagicWand,
    color: "from-purple-500 to-violet-600",
    label: "Magic Shows",
  },
  {
    id: 2,
    title: "Balloon Artists",
    description:
      "We offer skilled Balloon Artists or Balloon Twisters as they are sometimes called. This can make any event 'pop' as they say! Kids and Adults alike love having their own balloon creation made right in front of them. We do pick our balloons fresh from the balloon garden daily! From animals such as Lions, and Tigers, and Bears, Oh My! to Flowers, Butterflies, and Balloon Headbands they are a must need for our enthusiastic crowds!",
    image: balloonArtists,
    icon: Balloon,
    color: "from-pink-500 to-orange-400",
    label: "Balloon Art",
  },
  {
    id: 3,
    title: "Facepainters",
    description:
      "We offer Facepainters to any event when you want to have something special. Using only hypo-allergenic industry standard water-based paints we offer a gentle, smooth and friendly face free product that will delight kids of all ages! From Spiderman, Butterflies, and Unicorns its evident they love it when their big smile crosses on their delighted faces! If you have a circus themed event, then you may want Kevo the Klown Facepainter which will add the aesthetic to the event. Dressed for your celebration.",
    image: facepainters,
    icon: PaintBrush,
    color: "from-sky-500 to-blue-600",
    label: "Face Painting",
  },
  {
    id: 4,
    title: "Strolling Close-Up Magic",
    description:
      "We offer Strolling Close-Up Magic for any event where guests are talking and hanging out such as cocktail parties and where they interact in a more casual manner of small groups. As the Walk-Around Magician goes from table to table as in Table-Side Magic or group to group, he performs for the guests mini-miracles up-close and sometimes in their own hands! The guests are left in wonder and awe and even outbursts of laughter and delight that will forge memories for years to come.",
    image: strollingMagic,
    icon: Sparkle,
    color: "from-amber-400 to-orange-500",
    label: "Close-Up Magic",
  },
  {
    id: 5,
    title: "Visual Storytellers",
    description:
      "We offer Visual Storytelling to many events such as Birthday Parties, Children's Parties, Libraries, Daycares, Schools, and Churches. We tell our stories through the medium of Large Balloons combining the visual of Magic effects that create a unique Balloon Magic Show! Kevo has developed this new concept by combining the arts of Balloon Creations along with his magic skills to create a Visual Storytelling concept that has all ages captivated with the highly visual balloons that are being presented. It's an experience that delights audiences of all ages.",
    image: visualStorytellers,
    icon: Palette,
    color: "from-fuchsia-500 to-purple-600",
    label: "Creative Shows",
  },
  {
    id: 6,
    title: "Clowns and Caricature Artists",
    description:
      "We offer Clowns for Children's Parties or any special event such as circus themed events at companies, picnics, libraries, schools, or daycares. Kevo the Klown has been performing and entertaining kids of all ages for over 25 years! His zany interactive Birthday Party Magic Shows are great for birthday parties where he makes the child the star! He can also offer Facepainting and Balloon Artistry which is a complete package that will definitely highlight that special event for years to come.",
    image: clowns,
    icon: SmileyWink,
    color: "from-cyan-500 to-teal-500",
    label: "Clown Entertainment",
  },
  {
    id: 7,
    title: "Party Characters",
    description:
      "We offer Party Characters for Children's Parties, Children's Birthday Parties or Special Event Appearances of one of our favorite Characters. Meet our Superhero Team! We offer Batman and Spiderman for our two most popular Superheros. They can appear at your Children's party for picture taking moments! For additional fees they can perform their Superhero Magic Show, they can offer Superhero Themed Balloon Artistry, and Facepainting that will be a huge hit for the youngsters! Our other Characters can make your celebration even more special.",
    image: partyCharacters,
    icon: MaskHappy,
    color: "from-blue-500 to-indigo-600",
    label: "Character Appearances",
  },
];

const ServicesGrid = () => {
  const [selectedService, setSelectedService] = useState(null);

  // Open the page from the top (banner), not at the previous page's scroll position.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!selectedService) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedService]);

  return (
    <section className="relative overflow-hidden bg-[#FCFAFF] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-200/20 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyan-200/20 blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px]">

        {/* Section Heading */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 md:mb-12 md:grid-cols-2 md:gap-10">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200/70 bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-purple-600 shadow-sm">
              <Sparkle size={14} weight="fill" />
              What We Do
            </div>

            <h2 className="max-w-xl text-4xl font-black leading-[1.08] tracking-tight text-[#1B1035] sm:text-5xl lg:text-[54px]">
              A Little Magic.
              <span className="block bg-gradient-to-r from-purple-500 via-violet-500 to-blue-500 bg-clip-text text-transparent">
                A Lot of Fun.
              </span>
            </h2>
          </div>

          <div className="md:pb-2 md:pl-8">
            <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              From magical performances to creative balloon artistry, explore
              experiences designed to bring smiles, laughter and unforgettable
              memories to every celebration.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <span className="h-[3px] w-10 rounded-full bg-yellow-400" />
              <span className="h-[3px] w-6 rounded-full bg-purple-500" />
              <span className="h-[3px] w-3 rounded-full bg-cyan-500" />
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const ServiceIcon = service.icon;

            return (
              <article
                key={service.id}
                className="group overflow-hidden rounded-[24px] border border-white bg-white shadow-[0_8px_30px_rgba(36,20,65,0.055)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(36,20,65,0.12)]"
              >
                {/* Image - Full Width Without Cropping */}
                <div className="relative overflow-hidden bg-white">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160D2D]/25 via-transparent to-transparent opacity-70" />

                  {/* Number */}
                  <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/30 bg-white/85 text-xs font-black text-[#1B1035] shadow-lg backdrop-blur-md">
                    {String(service.id).padStart(2, "0")}
                  </div>

                  {/* Icon */}
                  <div
                    className={`absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} text-white shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                  >
                    <ServiceIcon size={22} weight="duotone" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col p-5 sm:p-6">
                  <div className="mb-4 flex items-center gap-1.5">
                    <span className="h-[3px] w-7 rounded-full bg-yellow-400" />
                    <span className="h-[3px] w-4 rounded-full bg-purple-500" />
                    <span className="h-[3px] w-2 rounded-full bg-cyan-500" />
                  </div>

                  <p className="mb-2 text-[9px] font-extrabold uppercase tracking-[0.2em] text-purple-500">
                    Silly Kevo Events
                  </p>

                  <h3 className="mb-3 text-xl font-extrabold leading-tight text-[#1B1035] transition-colors duration-300 group-hover:text-purple-600">
                    {service.title}
                  </h3>

                  <p className="text-[13px] leading-[1.9] text-slate-500">
                    {getShortDescription(service.description)}
                  </p>

                  {/* Read More Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    aria-label={`Read more about ${service.title}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-purple-200 bg-purple-50/70 px-4 py-2.5 text-xs font-bold text-purple-700 transition-all duration-300 hover:gap-3 hover:border-purple-500 hover:bg-purple-600 hover:text-white hover:shadow-lg hover:shadow-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2"
                  >
                    Read More

                    <ArrowUpRight
                      size={17}
                      weight="bold"
                      className="transition-transform duration-300 group-hover/link:-translate-y-0.5"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-16 overflow-hidden rounded-[28px] bg-[#1B1035] px-6 py-10 sm:px-10 lg:mt-20 lg:py-12">
          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-purple-500/20 blur-[80px]" />

          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-cyan-500/15 blur-[80px]" />

          <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-yellow-300">
                <Star size={18} weight="fill" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                  Make Your Event Special
                </span>
              </div>

              <h3 className="text-2xl font-black text-white sm:text-3xl">
                Ready to Add Some Magic?
              </h3>

              <p className="mt-2 max-w-lg text-sm leading-6 text-white/60">
                Let's make your next celebration unforgettable with fun,
                laughter and magical experiences.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-violet-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-purple-950/30 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              Contact Us
              <ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </div>

      {/* Service Popup */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#10091F]/80 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setSelectedService(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="relative my-auto w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/20 bg-white shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:rounded-[34px]"
            style={{ animation: "servicePopupIn 0.35s ease-out" }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close popup"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition-all hover:rotate-90 hover:bg-white hover:text-[#1B1035] sm:right-5 sm:top-5"
            >
              <X size={21} weight="bold" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr]">

              {/* Image Panel */}
              <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-[#1B1035] sm:min-h-[340px] md:min-h-[570px]">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="relative z-0 max-h-[570px] w-full object-contain"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160D2D]/90 via-transparent to-transparent" />

                <div className="absolute left-5 top-5 z-10 rounded-xl border border-white/30 bg-white/15 px-4 py-2 text-xs font-bold tracking-widest text-white backdrop-blur-md">
                  SERVICE {String(selectedService.id).padStart(2, "0")}
                </div>

                <div className="absolute bottom-6 left-6 right-6 z-10 sm:bottom-9 sm:left-8 sm:right-8">
                  <div
                    className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedService.color} text-white shadow-xl`}
                  >
                    {(() => {
                      const SelectedIcon = selectedService.icon;

                      return <SelectedIcon size={30} weight="duotone" />;
                    })()}
                  </div>

                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-300">
                    Silly Kevo Events
                  </p>

                  <h3 className="max-w-md text-3xl font-black leading-tight text-white sm:text-4xl">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Details Panel */}
              <div className="relative flex flex-col justify-center p-6 sm:p-9 md:p-10">
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-purple-100/80 blur-[70px]" />

                <div className="relative">
                  <div className="mb-6 flex items-center gap-2">
                    <span className="h-[3px] w-9 rounded-full bg-yellow-400" />
                    <span className="h-[3px] w-6 rounded-full bg-purple-500" />
                    <span className="h-[3px] w-3 rounded-full bg-cyan-500" />
                  </div>

                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-50 px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-purple-600">
                    <Sparkle size={14} weight="fill" />
                    {selectedService.label}
                  </div>

                  <h4
                    id="service-modal-title"
                    className="mb-5 text-2xl font-black leading-tight text-[#1B1035] sm:text-3xl"
                  >
                    Let's Make It Magical!
                  </h4>

                  <p className="max-h-[260px] overflow-y-auto pr-2 text-sm leading-8 text-slate-600 sm:max-h-[320px]">
                    {selectedService.description}
                  </p>

                  <div className="my-7 h-px w-full bg-gradient-to-r from-purple-200 via-slate-100 to-transparent" />

                  <div className="mb-7 flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                      <CheckCircle size={19} weight="fill" />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#1B1035]">
                        Make Your Celebration Memorable
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Bring smiles, laughter and unforgettable moments to
                        your special event.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      to="/contact"
                      onClick={() => setSelectedService(null)}
                      className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition-all hover:-translate-y-1 hover:shadow-xl"
                    >
                      Book This Service
                      <ArrowUpRight size={18} weight="bold" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setSelectedService(null)}
                      className="rounded-full border border-slate-200 px-6 py-3.5 text-sm font-bold text-slate-600 transition-colors hover:border-purple-300 hover:text-purple-600"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Animation */}
      <style>
        {`
          @keyframes servicePopupIn {
            from {
              opacity: 0;
              transform: translateY(25px) scale(0.97);
            }

            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
              animation-duration: 0.01ms !important;
              transition-duration: 0.01ms !important;
            }
          }
        `}
      </style>
    </section>
  );
};

export default ServicesGrid;