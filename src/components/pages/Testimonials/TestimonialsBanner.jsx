import { NavLink } from "react-router-dom";
import {
  House,
  CaretRight,
  Sparkle,
  Star,
} from "@phosphor-icons/react";

const TestimonialsBanner = () => {
  const backgroundImage =
    "https://images.unsplash.com/photo-1790714925957-812995c0e395?auto=format&fit=crop&w=2000&q=90";

  return (
    <section
      className="relative isolate flex min-h-[380px] items-center overflow-hidden bg-cover bg-center bg-no-repeat sm:min-h-[440px] lg:min-h-[500px]"
      style={{
        backgroundImage: `url("${backgroundImage}")`,
      }}
    >
      {/* Dark Purple Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1B1035]/95 via-[#1B1035]/75 to-[#1B1035]/35" />

      {/* Additional Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1B1035]/55 via-transparent to-[#1B1035]/25" />

      {/* Purple Glow */}
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#A855F7]/25 blur-[120px]" />

      {/* Cyan Glow */}
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#0891B2]/20 blur-[120px]" />

      {/* Golden Glow */}
      <div className="pointer-events-none absolute right-[25%] top-10 h-64 w-64 rounded-full bg-[#FFD43B]/15 blur-[110px]" />

      {/* Magical Sparkles */}
      <div className="pointer-events-none absolute right-[15%] top-[20%] animate-pulse">
        <Sparkle
          size={34}
          weight="fill"
          className="text-[#FFD43B]/60"
        />
      </div>

      <div className="pointer-events-none absolute right-[35%] bottom-[20%] animate-pulse">
        <Sparkle
          size={22}
          weight="fill"
          className="text-[#A855F7]/70"
        />
      </div>

      <div className="pointer-events-none absolute left-[45%] top-[30%] animate-pulse">
        <Sparkle
          size={17}
          weight="fill"
          className="text-[#67E8F9]/70"
        />
      </div>

      {/* Top Gradient Border */}
      <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-[#A855F7] via-[#FFD43B] to-[#67E8F9]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">

        {/* Breadcrumb */}
        <div className="mb-7 flex animate-[fadeInUp_0.6s_ease-out_both] items-center gap-2 text-sm font-medium text-white/70">
          <NavLink
            to="/"
            className="flex items-center gap-2 transition-colors duration-300 hover:text-[#FFD43B]"
          >
            <House size={17} weight="fill" />
            Home
          </NavLink>

          <CaretRight size={14} />

          <span className="font-semibold text-[#FFD43B]">
            Testimonials
          </span>
        </div>

        {/* Heading Content */}
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <div className="mb-4 inline-flex animate-[fadeInUp_0.7s_ease-out_both] items-center gap-2 rounded-full border border-[#A855F7]/50 bg-white/10 px-4 py-2 backdrop-blur-md">
            <Sparkle
              size={16}
              weight="fill"
              className="text-[#FFD43B]"
            />

            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white sm:text-xs">
              Happy Client Stories
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="animate-[fadeInUp_0.8s_ease-out_both] text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Client{" "}
            <span className="bg-gradient-to-r from-[#FFD43B] via-[#F5AE20] to-[#A855F7] bg-clip-text text-transparent">
              Testimonials
            </span>
          </h1>

          {/* Short Description */}
          <p className="mt-5 max-w-xl animate-[fadeInUp_0.9s_ease-out_both] text-base leading-7 text-white/85 sm:text-lg">
            Real stories and happy memories from our wonderful clients.
          </p>

          {/* Rating Highlight */}
          <div className="mt-6 flex animate-[fadeInUp_1s_ease-out_both] flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 text-[#FFD43B]">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  size={18}
                  weight="fill"
                />
              ))}
            </div>

            <span className="text-sm font-bold text-white">
              Happy Memories, Happy Clients
            </span>
          </div>

          {/* Bottom Accent */}
          <div className="mt-7 flex items-center gap-3 animate-[fadeInUp_1.1s_ease-out_both]">
            <span className="h-1 w-16 rounded-full bg-[#FFD43B]" />
            <span className="h-1 w-8 rounded-full bg-[#A855F7]" />
            <span className="h-1 w-4 rounded-full bg-[#67E8F9]" />
          </div>

        </div>
      </div>

      {/* Bottom Gradient Border */}
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#A855F7] via-[#FFD43B] to-[#67E8F9]" />

      {/* Animations */}
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(25px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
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

export default TestimonialsBanner;