import React, { useState, useEffect } from "react";
import {
  X,
  CaretLeft,
  CaretRight,
  MagnifyingGlassPlus,
  Sparkle,
} from "@phosphor-icons/react";

const portfolioImages = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1000&q=85",
    title: "Magical Celebrations",
    category: "Live Events",
    size: "lg",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85",
    title: "Special Moments",
    category: "Celebrations",
    size: "sm",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
    title: "Beautiful Events",
    category: "Event Planning",
    size: "sm",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85",
    title: "Party Magic",
    category: "Birthday Parties",
    size: "md",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=85",
    title: "Unforgettable Nights",
    category: "Special Events",
    size: "sm",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85",
    title: "Creative Experiences",
    category: "Celebrations",
    size: "sm",
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=85",
    title: "Grand Celebrations",
    category: "Live Entertainment",
    size: "lg",
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85",
    title: "Party Experiences",
    category: "Entertainment",
    size: "sm",
  },
  {
    id: 9,
    image:
      "https://images.unsplash.com/photo-1492681290082-e932832941e6?auto=format&fit=crop&w=900&q=85",
    title: "Magical Memories",
    category: "Special Moments",
    size: "sm",
  },
];

const PortfolioGrid = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Open image
  const openImage = (image) => {
    setSelectedImage(image);
  };

  // Close image
  const closeImage = () => {
    setSelectedImage(null);
  };

  // Previous image
  const previousImage = () => {
    const currentIndex = portfolioImages.findIndex(
      (item) => item.id === selectedImage.id
    );

    const previousIndex =
      (currentIndex - 1 + portfolioImages.length) %
      portfolioImages.length;

    setSelectedImage(portfolioImages[previousIndex]);
  };

  // Next image
  const nextImage = () => {
    const currentIndex = portfolioImages.findIndex(
      (item) => item.id === selectedImage.id
    );

    const nextIndex = (currentIndex + 1) % portfolioImages.length;

    setSelectedImage(portfolioImages[nextIndex]);
  };

  // Keyboard navigation and body scroll
  useEffect(() => {
    if (!selectedImage) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeImage();
      if (event.key === "ArrowLeft") previousImage();
      if (event.key === "ArrowRight") nextImage();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <section
      id="portfolio-gallery"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#FAF8FF] to-[#F0FBFF] py-16 md:py-24"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-purple-200/30 blur-[110px]" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-cyan-200/30 blur-[110px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-xs font-bold tracking-wide text-purple-700">
            <Sparkle size={16} weight="fill" />
            OUR GALLERY
          </div>

          <h2 className="text-3xl font-extrabold leading-tight text-[#24143D] sm:text-4xl lg:text-[42px]">
            Moments Worth{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-600 bg-clip-text text-transparent">
              Remembering
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
            A glimpse into the celebrations, experiences, and magical
            moments we've helped create.
          </p>

        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {portfolioImages.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openImage(item)}
              className={`portfolio-item group relative cursor-pointer overflow-hidden rounded-2xl bg-purple-100 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-200/50 ${
                item.size === "lg"
                  ? "sm:row-span-2"
                  : item.size === "md"
                    ? "lg:row-span-2"
                    : ""
              }`}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >

              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  item.size === "lg"
                    ? "min-h-[300px] sm:min-h-[450px]"
                    : item.size === "md"
                      ? "min-h-[280px] lg:min-h-[450px]"
                      : "min-h-[280px]"
                }`}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1035]/85 via-[#1B1035]/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Hover Icon */}
              <div className="absolute right-5 top-5 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <MagnifyingGlassPlus size={22} weight="bold" />
              </div>

              {/* Image Content */}
              <div className="absolute bottom-0 left-0 w-full translate-y-3 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">

                <span className="mb-2 inline-block rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  {item.category}
                </span>

                <h3 className="text-xl font-extrabold text-white">
                  {item.title}
                </h3>

              </div>

            </div>
          ))}

        </div>

        {/* Bottom Text */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-500">
            <Sparkle
              size={15}
              weight="fill"
              className="mr-1 inline text-purple-500"
            />
            Click on any image to explore it in detail.
          </p>
        </div>

      </div>

      {/* Image Lightbox / Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#10091F]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={closeImage}
        >

          {/* Close Button */}
          <button
            onClick={closeImage}
            className="absolute right-5 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:rotate-90 hover:bg-white/20"
            aria-label="Close image"
          >
            <X size={24} weight="bold" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              previousImage();
            }}
            className="absolute left-3 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:bg-purple-600 sm:left-6"
            aria-label="Previous image"
          >
            <CaretLeft size={25} weight="bold" />
          </button>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-3 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:bg-purple-600 sm:right-6"
            aria-label="Next image"
          >
            <CaretRight size={25} weight="bold" />
          </button>

          {/* Modal Content */}
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center animate-[imageZoom_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Full Image */}
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl"
            />

            {/* Image Details */}
            <div className="mt-5 text-center">

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-300">
                {selectedImage.category}
              </span>

              <h3 className="mt-2 text-xl font-extrabold text-white sm:text-2xl">
                {selectedImage.title}
              </h3>

              <p className="mt-2 text-xs text-white/50">
                {portfolioImages.findIndex(
                  (item) => item.id === selectedImage.id
                ) + 1}{" "}
                / {portfolioImages.length}
              </p>

            </div>

          </div>

        </div>
      )}

      {/* Animations */}
      <style>
        {`
          .portfolio-item {
            animation: portfolioFade 0.6s ease-out both;
          }

          @keyframes portfolioFade {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes imageZoom {
            from {
              opacity: 0;
              transform: scale(0.96);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .portfolio-item {
              animation: none;
              transition: none;
            }
          }
        `}
      </style>
    </section>
  );
};

export default PortfolioGrid;