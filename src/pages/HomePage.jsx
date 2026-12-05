import React from "react";
import { Link } from "react-router";

const HomePage = () => {
  return (
    <div className="overflow-hidden">
      {/* ==============================
          HERO SECTION
      ============================== */}

      <section className="relative bg-surface-container-low">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24">
          {/* Left Content */}
          <div className="flex flex-col items-start">
            {/* Trust Badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border-warm bg-surface px-4 py-2">
              <span className="material-symbols-outlined text-lg text-success">
                verified
              </span>

              <span className="text-xs font-semibold text-primary sm:text-sm">
                Trusted by 2,500+ Happy Patients
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-2xl font-heading text-5xl leading-[1.1] tracking-tight text-primary sm:text-6xl lg:text-7xl">
              Confident Smiles.
              <span className="mt-2 block italic text-success">
                Exceptional Care.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
              Experience personalized dental care in a calm, modern environment
              designed around your comfort and confidence.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-success hover:text-white"
              >
                Book Your Visit
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </Link>

              <Link
                to="/service"
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-7 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:border-primary hover:bg-soft-blue"
              >
                Explore Services
              </Link>
            </div>

            {/* Rating */}
            <div className="mt-9 flex items-center gap-4">
              <div className="flex items-center gap-1 text-success">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className="material-symbols-outlined text-xl"
                    style={{
                      fontVariationSettings: "'FILL' 1",
                    }}
                  >
                    star
                  </span>
                ))}
              </div>

              <span className="text-sm font-semibold text-primary">
                4.9/5 Patient Rating
              </span>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            {/* Background Shape */}
            <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-secondary/20 blur-3xl" />

            {/* Main Image */}
            <div className="relative aspect-[4/5] max-h-[580px] overflow-hidden rounded-[2rem] border border-border-warm bg-soft-blue">
              <img
                src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1200&q=85"
                alt="Smiling patient with a confident smile"
                className="h-full w-full object-cover object-center"
              />

              {/* Image Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>

            {/* Floating Card 1 */}
            <div className="absolute left-[-12px] top-8 hidden items-center gap-3 rounded-2xl border border-border-warm bg-surface px-5 py-4 shadow-card sm:flex lg:left-[-35px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-soft-blue text-success">
                <span className="material-symbols-outlined text-2xl">
                  medical_services
                </span>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-primary">
                  Expert Dentists
                </h3>

                <p className="mt-1 text-xs text-text-secondary">
                  Experienced & Caring Team
                </p>
              </div>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute bottom-8 right-[-10px] hidden items-center gap-3 rounded-2xl border border-border-warm bg-surface px-5 py-4 shadow-card sm:flex lg:right-[-25px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-soft text-success">
                <span className="material-symbols-outlined text-2xl">
                  favorite
                </span>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-primary">
                  Personalized Care
                </h3>

                <p className="mt-1 text-xs text-text-secondary">
                  Treatment Designed for You
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          STATS SECTION
      ============================== */}

      <section className="border-b border-border-subtle bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-12 md:px-8 lg:grid-cols-4">
          {[
            {
              number: "15+",
              label: "Years of Experience",
            },
            {
              number: "2,500+",
              label: "Happy Patients",
            },
            {
              number: "12+",
              label: "Dental Specialists",
            },
            {
              number: "98%",
              label: "Patient Satisfaction",
            },
          ].map((item, index) => (
            <div
              key={item.label}
              className={`flex flex-col gap-2 ${
                index !== 3 ? "lg:border-r lg:border-border-subtle lg:pr-6" : ""
              }`}
            >
              <span className="font-heading text-4xl text-primary sm:text-5xl">
                {item.number}
              </span>

              <span className="text-sm text-text-secondary sm:text-base">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ==============================
          SERVICES SECTION
      ============================== */}

      <section className="bg-soft-blue py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {/* Section Heading */}
          <div className="mb-12 max-w-2xl">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
              Our Services
            </span>

            <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
              Complete Dental Care,
              <span className="block italic">One Beautiful Smile.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-text-secondary">
              From routine checkups to advanced smile transformations, we
              provide personalized care for every stage of your dental journey.
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "dentistry",
                title: "General Dentistry",
                description: "Routine checkups, cleaning, and preventive care.",
              },
              {
                icon: "auto_awesome",
                title: "Cosmetic Dentistry",
                description:
                  "Enhance your smile with modern cosmetic treatments.",
              },
              {
                icon: "brightness_high",
                title: "Teeth Whitening",
                description: "Professional whitening for a brighter smile.",
              },
              {
                icon: "health_and_safety",
                title: "Dental Implants",
                description: "Reliable solutions for missing teeth.",
              },
              {
                icon: "straighten",
                title: "Orthodontics",
                description: "Modern teeth alignment and smile correction.",
              },
              {
                icon: "child_care",
                title: "Pediatric Dentistry",
                description: "Gentle and friendly dental care for children.",
              },
            ].map((service) => (
              <article
                key={service.title}
                className="group flex flex-col justify-between gap-7 rounded-2xl border border-border-subtle bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-card"
              >
                <div>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-soft-blue text-success transition-colors duration-300 group-hover:bg-secondary">
                    <span className="material-symbols-outlined text-3xl">
                      {service.icon}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl text-primary">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {service.description}
                  </p>
                </div>

                <Link
                  to="/service"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-success"
                >
                  Learn More
                  <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==============================
          WHY CHOOSE US
      ============================== */}

      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          {/* Image */}
          <div className="relative">
            <div className="absolute -bottom-5 -left-5 -z-10 h-full w-full rounded-3xl bg-soft-blue" />

            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-border-subtle">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                alt="Modern dental clinic treatment room"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
              Why Dentora
            </span>

            <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
              Care That Goes
              <span className="block italic">Beyond Your Smile.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-text-secondary">
              Every visit is designed to feel unhurried, transparent, and deeply
              reassuring from the moment you step inside.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {[
                {
                  icon: "workspace_premium",
                  title: "Experienced Dental Specialists",
                  description:
                    "A dedicated team focused on personalized dental care.",
                },
                {
                  icon: "biotech",
                  title: "Modern Dental Technology",
                  description:
                    "Modern equipment designed to support precision.",
                },
                {
                  icon: "spa",
                  title: "Comfortable Treatment Experience",
                  description:
                    "A calm and welcoming environment for every visit.",
                },
                {
                  icon: "assignment_turned_in",
                  title: "Personalized Treatment Plans",
                  description: "Care plans tailored to your needs and goals.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-border-warm bg-surface-container-low p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-success">
                    <span className="material-symbols-outlined text-2xl">
                      {item.icon}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-semibold text-primary">{item.title}</h3>

                    <p className="mt-1 text-sm leading-6 text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          FINAL CTA
      ============================== */}

      <section className="bg-primary py-20 text-white lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-secondary">
              Start Your Journey
            </span>

            <h2 className="font-heading text-4xl leading-tight sm:text-5xl">
              Your Healthier Smile
              <span className="block italic">Starts Here.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-soft-blue">
              Take the first step toward better dental health. Schedule your
              visit with our friendly team today.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:bg-white"
            >
              Book an Appointment
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>

            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span className="material-symbols-outlined">call</span>
              Call Our Clinic
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
