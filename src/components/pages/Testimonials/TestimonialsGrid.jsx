import React, { useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { Star, Quotes, Sparkle } from "@phosphor-icons/react";

const testimonials = [
  {
    name: "Jessica Williams",
    role: "Birthday Event",
    initial: "JW",
    rating: 5,
    review:
      "Silly Kevo Events made my daughter's birthday absolutely magical! Everything was perfectly organized, and the entertainment was amazing. The kids had the best time!",
  },
  {
    name: "Michael Anderson",
    role: "Corporate Event",
    initial: "MA",
    rating: 5,
    review:
      "Professional, creative, and incredibly entertaining! Our corporate event was a huge success. Everyone loved the experience, and we will definitely book again.",
  },
  {
    name: "Sarah Thompson",
    role: "Private Celebration",
    initial: "ST",
    rating: 5,
    review:
      "From the initial planning to the final performance, everything was fantastic. The magical atmosphere made our celebration truly unforgettable.",
  },
  {
    name: "David Johnson",
    role: "Family Event",
    initial: "DJ",
    rating: 5,
    review:
      "We had an amazing experience! The entertainment was engaging for both children and adults. Highly recommended for anyone looking to make their event special.",
  },
  {
    name: "Emily Carter",
    role: "Birthday Party",
    initial: "EC",
    rating: 5,
    review:
      "Absolutely wonderful! The attention to detail, energy, and creativity were beyond our expectations. Our guests are still talking about the event!",
  },
  {
    name: "Christopher Lee",
    role: "Special Event",
    initial: "CL",
    rating: 5,
    review:
      "A truly memorable experience. Everything felt unique and thoughtfully planned. Thank you for bringing so much fun and magic to our special day!",
  },
  {
    name: "John Smith",
    role: "Special Event",
    initial: "JS",
    rating: 5,
    review:
      "Kevo can add that special something to your space to maximize it to the next level. From Balloon Arches, Balloon Towers, to Table Toppers",
  },
];

const TestimonialsGrid = () => {
  // Open the page from the top (banner), not at the previous page's scroll position.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#FAF8FF] to-[#F0FBFF] py-16 md:py-20">

      {/* Background Gradient Effects */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-purple-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-cyan-200/40 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-xs font-bold tracking-wide text-purple-700">
            <Sparkle size={15} weight="fill" />
            HAPPY EXPERIENCES
          </div>

          <h2 className="text-3xl font-extrabold leading-tight text-[#24143D] sm:text-4xl lg:text-[42px]">
            What People{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-600 bg-clip-text text-transparent">
              Say About Us
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
            Every event creates a memory. Discover what our happy clients
            have to say about their magical experiences with us.
          </p>

          {/* Overall Rating */}
          <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-purple-100 bg-white/80 px-5 py-3 shadow-sm shadow-purple-100/50">
            <div className="flex items-center gap-1 text-[#F5AE20]">
              {[...Array(5)].map((_, index) => (
                <Star key={index} size={17} weight="fill" />
              ))}
            </div>

            <span className="text-sm font-extrabold text-[#24143D]">5.0</span>

            <span className="text-xs text-gray-500">
              Client Experiences
            </span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="testimonial-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-purple-100/80 bg-gradient-to-br from-white via-white to-purple-50/70 p-6 shadow-[0_5px_25px_rgba(70,40,110,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-200 hover:shadow-[0_15px_35px_rgba(120,80,180,0.12)]"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >

              {/* Card Decorative Gradient */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-purple-200/30 blur-3xl transition-all duration-500 group-hover:bg-purple-300/50" />

              {/* Quote Icon & Rating */}
              <div className="relative mb-5 flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-100 bg-gradient-to-br from-purple-50 to-pink-50 text-purple-600 transition-transform duration-300 group-hover:scale-105">
                  <Quotes size={23} weight="fill" />
                </div>

                <div className="flex items-center gap-1 text-[#F5AE20]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={14} weight="fill" />
                  ))}
                </div>
              </div>

              {/* Review */}
              <p className="relative flex-1 text-sm leading-7 text-gray-600">
                "{item.review}"
              </p>

              {/* Divider */}
              <div className="my-6 h-px w-full bg-gradient-to-r from-purple-200 via-pink-100 to-transparent" />

              {/* Client Details */}
              <div className="relative flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-purple-200 bg-gradient-to-br from-purple-500 to-indigo-500 text-xs font-extrabold text-white shadow-sm">
                  {item.initial}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#24143D] transition-colors group-hover:text-purple-600">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    {item.role}
                  </p>
                </div>

                <div className="ml-auto">
                  <Sparkle
                    size={19}
                    weight="fill"
                    className="text-purple-300 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110"
                  />
                </div>

              </div>
            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">

          <p className="text-sm text-gray-500">
            Ready to create your own unforgettable experience?
          </p>

          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-200"
          >
            Let's Create Magic
            <Sparkle size={17} weight="fill" />
          </Link>

        </div>
      </div>

      {/* Small Entrance Animation */}
      <style>{`
        .testimonial-card {
          animation: testimonialFade 0.6s ease-out both;
        }

        @keyframes testimonialFade {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonial-card {
            animation: none;
            transition: none;
          }
        }
      `}</style>

    </section>
  );
};

export default TestimonialsGrid;