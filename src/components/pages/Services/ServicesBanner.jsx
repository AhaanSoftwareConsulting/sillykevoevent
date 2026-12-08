import { NavLink } from "react-router-dom";
import {
  House,
  CaretRight,
  Sparkle,
} from "@phosphor-icons/react";

const ServicesBanner = () => {
  const backgroundImage =
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=2000&q=90";

  return (
    <section
      className="relative isolate flex min-h-[380px] items-center overflow-hidden bg-cover bg-center bg-no-repeat sm:min-h-[440px] lg:min-h-[500px]"
      style={{
        backgroundImage: `url("${backgroundImage}")`,
      }}
    >
      {/* Dark Purple Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1B1035]/95 via-[#1B1035]/80 to-[#1B1035]/45" />

      {/* Additional Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1B1035]/40 via-transparent to-[#1B1035]/20" />

      {/* Purple Glow */}
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#A855F7]/20 blur-[120px]" />

      {/* Cyan Glow */}
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#0891B2]/20 blur-[120px]" />

      {/* Golden Glow */}
      <div className="pointer-events-none absolute right-[25%] top-10 h-64 w-64 rounded-full bg-[#FFD43B]/10 blur-[110px]" />

      {/* Top Gradient Border */}
      <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-[#A855F7] via-[#FFD43B] to-[#67E8F9]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">

        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm font-medium text-white/70">

          <NavLink
            to="/"
            className="flex items-center gap-2 transition-colors duration-300 hover:text-[#FFD43B]"
          >
            <House size={17} weight="fill" />
            Home
          </NavLink>

          <CaretRight size={14} />

          <span className="font-semibold text-[#FFD43B]">
            Services
          </span>

        </div>

        {/* Heading Content */}
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A855F7]/50 bg-white/10 px-4 py-2 backdrop-blur-md">

            <Sparkle
              size={16}
              weight="fill"
              className="text-[#FFD43B]"
            />

            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white sm:text-xs">
              Explore Our Services
            </span>

          </div>

          {/* Main Heading */}
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">

            Our{" "}

            <span className="bg-gradient-to-r from-[#FFD43B] via-[#F5AE20] to-[#A855F7] bg-clip-text text-transparent">
              Magical Services
            </span>

          </h1>

          {/* Subheading */}
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">

            From exciting magic shows and creative balloon artistry to
            face painting, strolling close-up magic and unforgettable
            entertainment, we bring fun, laughter and wonder to every
            celebration.

          </p>

          {/* Bottom Accent */}
          <div className="mt-8 flex items-center gap-3">

            <span className="h-1 w-16 rounded-full bg-[#FFD43B]" />

            <span className="h-1 w-8 rounded-full bg-[#A855F7]" />

            <span className="h-1 w-4 rounded-full bg-[#67E8F9]" />

          </div>

        </div>

      </div>

      {/* Bottom Gradient Border */}
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#A855F7] via-[#FFD43B] to-[#67E8F9]" />

    </section>
  );
};

export default ServicesBanner;