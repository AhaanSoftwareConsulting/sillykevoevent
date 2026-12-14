import { useLayoutEffect } from "react";
import { useForm } from "react-hook-form";

const BUDGETS = [
  "$100–$299",
  "$300–$499",
  "$500–$999",
  "Over $1000",
  "Other",
];

const ENVIRONMENTS = ["Inside", "Outside", "Both"];

const SERVICES = [
  "Balloon artist",
  "Face painting",
  "Juggler",
  "Magician",
  "Clown",
  "Caricature artist",
  "No entertainment",
];

const INFO = [
  {
    title: "Our phone",
    text: "(913) 202-0806",
    href: "tel:+9132020806",
    box: "bg-[#a048d8]/[.09] border-[#a048d8]/30",
    icon: "text-[#a048d8]",
    path: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    ),
  },
  {
    title: "Email us",
    text: "sillykevo@yahoo.com",
    href: "mailto:sillykevo@yahoo.com",
    box: "bg-[#f89800]/[.09] border-[#f89800]/30",
    icon: "text-[#f89800]",
    path: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
  },
  {
    title: "Our location",
    text: "1007 Brentwood Circle, Belton, MO 64012",
    href: "https://maps.app.goo.gl/1WPRDbebMw8FUva88",
    box: "bg-[#70e0f8]/[.12] border-[#70e0f8]/40",
    icon: "text-[#1ea3c4]",
    path: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
];

/* ---------- Shared Styles ---------- */

// Input background colors intentionally unchanged.
const inputCls =
  "w-full rounded-xl border border-[#b8860b]/30 bg-[#70e0f8]/[.12] " +
  "px-4 py-3.5 text-sm text-[#2e2458] " +
  "placeholder:text-[#8d83aa] transition-all duration-300 " +
  "hover:border-[#a048d8]/40 " +
  "focus:border-[#a048d8] focus:bg-white focus:outline-none " +
  "focus:ring-4 focus:ring-[#a048d8]/10";

const labelCls =
  "mb-2 block text-sm font-bold tracking-tight text-[#2e2458]";

/* ---------- Field Component ---------- */

function Field({
  id,
  label,
  type = "text",
  span = "lg:col-span-6",
  textarea = false,
  required = false,
  placeholder = "",
  register,
  error,
  validation = {},
}) {
  return (
    <div className={`col-span-12 ${span} field-item`}>
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && <span className="ml-1 text-[#a048d8]">*</span>}
      </label>

      {textarea ? (
        <textarea
          id={id}
          placeholder={placeholder}
          {...register(id, validation)}
          className={`${inputCls} min-h-[115px] resize-y`}
        />
      ) : (
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          {...register(id, validation)}
          className={`${inputCls} ${
            type === "date" ? "date-field cursor-pointer" : ""
          }`}
        />
      )}

      {error && (
        <p className="mt-1.5 text-xs font-semibold text-red-500">
          {error.message}
        </p>
      )}
    </div>
  );
}

/* ---------- Chips Component ---------- */

function Chips({
  legend,
  name,
  options,
  register,
  error,
  validation = {},
}) {
  return (
    <fieldset className="col-span-12 field-item">
      <legend className={labelCls}>
        {legend}
        <span className="ml-1 text-[#a048d8]">*</span>
      </legend>

      <div className="mt-3 flex flex-wrap gap-2.5">
        {options.map((option, index) => (
          <label key={option} className="cursor-pointer">
            <input
              type="radio"
              value={option}
              {...register(name, validation)}
              defaultChecked={index === 0}
              className="peer sr-only"
            />

            <span
              className="
                inline-flex items-center justify-center
                rounded-full border border-[#b8860b]/30
                bg-[#70e0f8]/[.12]
                px-4 py-2.5
                text-xs font-bold tracking-tight
                text-[#2e2458]
                transition-all duration-300
                hover:-translate-y-0.5
                hover:border-[#a048d8]/50
                hover:bg-purple-50
                peer-checked:border-[#b8860b]
                peer-checked:bg-gradient-to-br
                peer-checked:from-[#f8d000]
                peer-checked:to-[#f89800]
                peer-checked:text-[#2e2458]
                peer-checked:shadow-md
                peer-focus-visible:outline
                peer-focus-visible:outline-2
                peer-focus-visible:outline-offset-2
                peer-focus-visible:outline-[#a048d8]
              "
            >
              {option}
            </span>
          </label>
        ))}
      </div>

      {error && (
        <p className="mt-2 text-xs font-semibold text-red-500">
          {error.message}
        </p>
      )}
    </fieldset>
  );
}

/* ---------- Contact Information ---------- */

function ContactInformation() {
  return (
    <section
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
      aria-label="Contact information"
    >
      {INFO.map((item, index) => (
        <a
          key={item.title}
          href={item.href}
          target={item.title === "Our location" ? "_blank" : undefined}
          rel={item.title === "Our location" ? "noreferrer" : undefined}
          style={{ animationDelay: `${index * 120}ms` }}
          className={`
            contact-card group relative flex flex-col items-center
            justify-center overflow-hidden rounded-2xl border p-6
            text-center transition-all duration-500
            hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(80,64,152,0.12)]
            ${item.box}
          `}
        >
          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/40 blur-2xl transition-transform duration-500 group-hover:scale-150" />

          <div className="relative mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/80 shadow-sm transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
            <svg
              viewBox="0 0 24 24"
              className={`h-6 w-6 fill-none stroke-current stroke-2 ${item.icon}`}
              style={{
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }}
              aria-hidden="true"
            >
              {item.path}
            </svg>
          </div>

          <h3 className="relative mb-1 text-base font-extrabold tracking-tight text-[#2e2458]">
            {item.title}
          </h3>

          <p className="relative text-sm text-[#6b6290] transition-colors group-hover:text-[#a048d8]">
            {item.text}
          </p>
        </a>
      ))}
    </section>
  );
}

/* ---------- Form Section Heading ---------- */

function FormSectionHeading({ number, title, description }) {
  return (
    <div className="col-span-12 mb-1 border-b border-[#e9e3f1] pb-4">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#a048d8] to-[#504098] text-xs font-extrabold text-white shadow-md">
          {number}
        </span>

        <h3 className="text-lg font-extrabold tracking-tight text-[#2e2458]">
          {title}
        </h3>
      </div>

      {description && (
        <p className="mt-2 pl-11 text-sm leading-6 text-[#77708f]">
          {description}
        </p>
      )}
    </div>
  );
}

/* ---------- Contact Form ---------- */

function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    defaultValues: {
      budget: BUDGETS[0],
      environment: ENVIRONMENTS[0],
      service: SERVICES[0],
    },
  });

  const onSubmit = async (data) => {
    try {
      console.log("Contact Form Data:", data);

      // Connect your backend API here.
      // Example:
      // await axios.post("/api/contact", data);

      reset({
        budget: BUDGETS[0],
        environment: ENVIRONMENTS[0],
        service: SERVICES[0],
      });
    } catch (error) {
      console.error("Contact form submission failed:", error);
    }
  };

  return (
    <section className="mt-16">
      {/* Heading */}

      <div className="form-heading mb-8">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-[3px] w-8 rounded-full bg-[#f8d000]" />
          <span className="h-[3px] w-5 rounded-full bg-[#a048d8]" />
          <span className="h-[3px] w-3 rounded-full bg-[#70e0f8]" />
        </div>

        <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.2em] text-[#a048d8]">
          Let's plan something amazing
        </span>

        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#2e2458] sm:text-4xl">
          Tell Us About Your Event
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#77708f]">
          Share a few details about your celebration, and let's make it
          something special!
        </p>
      </div>

      {/* Form Card */}

      <div className="form-card relative overflow-hidden rounded-[28px] border border-[#e9e2f0] bg-white p-5 shadow-[0_15px_50px_rgba(80,64,152,0.07)] sm:p-8 lg:p-10">
        {/* Top accent */}

        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#f8d000] via-[#a048d8] to-[#70e0f8]" />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-12 gap-x-5 gap-y-7 sm:gap-x-6 sm:gap-y-8"
          noValidate
        >
          {/* Section 01 */}

          <FormSectionHeading
            number="01"
            title="Your Details"
            description="Let's start with your contact information."
          />

          <Field
            id="firstName"
            label="First name"
            required
            placeholder="Enter your first name"
            register={register}
            error={errors.firstName}
            validation={{
              required: "First name is required",
              minLength: {
                value: 2,
                message: "First name must be at least 2 characters",
              },
            }}
          />

          <Field
            id="lastName"
            label="Last name"
            required
            placeholder="Enter your last name"
            register={register}
            error={errors.lastName}
            validation={{
              required: "Last name is required",
            }}
          />

          <Field
            id="email"
            type="email"
            label="Email address"
            required
            placeholder="Enter your email address"
            register={register}
            error={errors.email}
            validation={{
              required: "Email address is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
              },
            }}
          />

          <Field
            id="phone"
            type="tel"
            label="Phone number"
            required
            placeholder="Enter your phone number"
            register={register}
            error={errors.phone}
            validation={{
              required: "Phone number is required",
              pattern: {
                value: /^[+]?[\d\s()-]{7,20}$/,
                message: "Please enter a valid phone number",
              },
            }}
          />

          {/* Section 02 */}

          <FormSectionHeading
            number="02"
            title="Event Details"
            description="Tell us when and where your celebration will take place."
          />

          <Field
            id="eventDate"
            type="date"
            label="Event date"
            required
            span="lg:col-span-4"
            register={register}
            error={errors.eventDate}
            validation={{
              required: "Event date is required",
            }}
          />

          <Field
            id="theme"
            label="Colors / theme"
            span="lg:col-span-8"
            placeholder="Tell us about your event colors or theme..."
            register={register}
          />

          {/* Section 03 */}

          <FormSectionHeading
            number="03"
            title="Budget & Entertainment"
            description="Help us understand your plans and entertainment preferences."
          />

          <Chips
            legend="What is your estimated budget?"
            name="budget"
            options={BUDGETS}
            register={register}
            error={errors.budget}
            validation={{
              required: "Please select your budget",
            }}
          />

          <Field
            id="otherBudget"
            label="If other, what's your budget?"
            span="lg:col-span-12"
            textarea
            placeholder="Please mention your estimated budget..."
            register={register}
          />

          <Chips
            legend="Where is the event?"
            name="environment"
            options={ENVIRONMENTS}
            register={register}
            error={errors.environment}
            validation={{
              required: "Please select event location type",
            }}
          />

          <Chips
            legend="Which entertainment services do you need?"
            name="service"
            options={SERVICES}
            register={register}
            error={errors.service}
            validation={{
              required: "Please select an entertainment service",
            }}
          />

          {/* Section 04 */}

          <FormSectionHeading
            number="04"
            title="Event Location"
            description="Share the venue and address so we can plan accordingly."
          />

          <Field
            id="eventLocation"
            label="Venue name"
            span="lg:col-span-4"
            required
            placeholder="Venue name"
            register={register}
            error={errors.eventLocation}
            validation={{
              required: "Event location is required",
            }}
          />

          <Field
            id="eventAddress"
            label="Street address"
            span="lg:col-span-8"
            required
            placeholder="Enter street address"
            register={register}
            error={errors.eventAddress}
            validation={{
              required: "Event street address is required",
            }}
          />

          <Field
            id="eventCity"
            label="City"
            span="lg:col-span-4"
            required
            placeholder="City"
            register={register}
            error={errors.eventCity}
            validation={{
              required: "Event city is required",
            }}
          />

          <Field
            id="eventState"
            label="State"
            span="lg:col-span-4"
            required
            placeholder="State"
            register={register}
            error={errors.eventState}
            validation={{
              required: "Event state is required",
            }}
          />

          <Field
            id="eventZip"
            label="ZIP code"
            span="lg:col-span-4"
            required
            placeholder="ZIP code"
            register={register}
            error={errors.eventZip}
            validation={{
              required: "Event ZIP code is required",
            }}
          />

          {/* Section 05 */}

          <FormSectionHeading
            number="05"
            title="Anything Else?"
            description="Any additional information you'd like us to know?"
          />

          <Field
            id="heardFrom"
            label="How did you hear about us?"
            span="lg:col-span-12"
            textarea
            placeholder="Let us know how you found Silly Kevo Events..."
            register={register}
          />

          {/* Email Note */}

          <div className="col-span-12 rounded-2xl border border-[#70e0f8]/50 bg-[#70e0f8]/[.10] p-4 sm:p-5">
            <p className="text-sm leading-7 text-[#6b6290]">
              Have specific décor pieces in mind? Email photos to{" "}
              <a
                href="mailto:sillykevo@yahoo.com"
                className="font-extrabold text-[#a048d8] underline underline-offset-4 transition-colors hover:text-[#504098]"
              >
                sillykevo@yahoo.com
              </a>{" "}
              with your event date in the subject line.
            </p>
          </div>

          {/* Submit */}

          <div className="col-span-12 pt-2 text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="
                submit-button group relative inline-flex items-center
                justify-center gap-3 overflow-hidden rounded-full
                bg-gradient-to-br from-[#a048d8] to-[#504098]
                px-10 py-4 text-sm font-extrabold tracking-wide text-white
                shadow-[0_5px_0_#3a2c78]
                transition-all duration-300
                hover:-translate-y-1
                hover:from-[#f89800] hover:to-[#f8d000]
                hover:text-[#2e2458]
                hover:shadow-[0_6px_0_#b8860b]
                disabled:cursor-not-allowed disabled:opacity-60
              "
            >
              <span className="relative z-10">
                {isSubmitting ? "Sending..." : "Send Request"}
              </span>

              <svg
                viewBox="0 0 24 24"
                className="relative z-10 h-5 w-5 fill-none stroke-current stroke-2 transition-transform duration-300 group-hover:translate-x-1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>

            {isSubmitSuccessful && (
              <p
                role="status"
                className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-bold text-green-700"
              >
                Thank you! Your request has been submitted.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

/* ---------- Main Contact Page ---------- */

export default function ContactUs() {
  // Open the page from the top (banner), not at the previous page's scroll position.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <div className="contact-page relative min-h-screen overflow-hidden bg-[#fffdf6] text-[#2e2458]">
      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-purple-200/20 blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 top-[600px] h-96 w-96 rounded-full bg-cyan-200/20 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-yellow-200/20 blur-[110px]" />

      <main className="relative z-10 mx-auto max-w-[1100px] px-4 pb-20 pt-12 sm:px-6 lg:pb-24 lg:pt-16">
        <div className="page-content">
          <ContactInformation />
          <ContactForm />
        </div>
      </main>

      <style>
        {`
          /* Page entrance animation */

          .page-content {
            animation: pageFadeUp 0.8s ease-out both;
          }

          @keyframes pageFadeUp {
            from {
              opacity: 0;
              transform: translateY(25px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          /* Contact cards */

          .contact-card {
            animation: cardFadeUp 0.7s ease-out both;
          }

          @keyframes cardFadeUp {
            from {
              opacity: 0;
              transform: translateY(25px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          /* Form card */

          .form-card {
            animation: formReveal 0.9s ease-out both;
            animation-delay: 0.2s;
          }

          @keyframes formReveal {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          /* Input focus animation */

          .field-item input,
          .field-item textarea {
            transition:
              border-color 0.3s ease,
              background-color 0.3s ease,
              box-shadow 0.3s ease,
              transform 0.3s ease;
          }

          .field-item input:focus,
          .field-item textarea:focus {
            transform: translateY(-1px);
          }

          /* Submit button shine */

          .submit-button::before {
            content: "";
            position: absolute;
            top: 0;
            left: -120%;
            width: 70%;
            height: 100%;
            transform: skewX(-25deg);
            background: linear-gradient(
              90deg,
              transparent,
              rgba(255,255,255,0.3),
              transparent
            );
            transition: left 0.7s ease;
          }

          .submit-button:hover::before {
            left: 150%;
          }

          /* Date input */

          input[type="date"] {
            color-scheme: light;
            background-color: rgba(112, 224, 248, 0.12);
          }

          input[type="date"]::-webkit-calendar-picker-indicator {
            cursor: pointer;
            opacity: 0.75;
          }

          input[type="radio"] {
            accent-color: #a048d8;
          }

          textarea {
            min-height: 100px;
          }

          /* Responsive adjustments */

          @media (max-width: 640px) {
            .form-card {
              border-radius: 20px;
            }

            .contact-card {
              padding: 20px;
            }
          }

          /* Reduced motion accessibility */

          @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
        `}
      </style>
    </div>
  );
}