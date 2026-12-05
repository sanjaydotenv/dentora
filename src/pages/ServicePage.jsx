import React, { useState } from "react";
import { Link } from "react-router";

const ServicePage = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  const services = [
    {
      id: "01",
      icon: "dentistry",
      title: "General Dentistry",
      description:
        "Keep your smile healthy with comprehensive dental examinations, professional cleaning, and preventive treatments.",
      tags: ["Dental Checkups", "Teeth Cleaning", "Preventive Care"],
      color: "bg-soft-blue",
    },
    {
      id: "02",
      icon: "auto_awesome",
      title: "Cosmetic Dentistry",
      description:
        "Enhance your natural smile with personalized cosmetic treatments designed around your aesthetic goals.",
      tags: ["Smile Design", "Veneers", "Smile Makeovers"],
      color: "bg-surface-container-low",
    },
    {
      id: "03",
      icon: "brightness_high",
      title: "Teeth Whitening",
      description:
        "Brighten your smile with professional whitening treatments tailored to your dental needs.",
      tags: ["Professional Whitening", "Stain Removal"],
      color: "bg-soft-blue",
    },
    {
      id: "04",
      icon: "health_and_safety",
      title: "Dental Implants",
      description:
        "Explore modern tooth replacement solutions designed to restore function and support your smile.",
      tags: ["Implant Consultation", "Tooth Replacement"],
      color: "bg-surface-container-low",
    },
    {
      id: "05",
      icon: "straighten",
      title: "Orthodontics",
      description:
        "Discover modern teeth alignment options that help improve your bite and smile appearance.",
      tags: ["Clear Aligners", "Braces", "Bite Correction"],
      color: "bg-soft-blue",
    },
    {
      id: "06",
      icon: "child_care",
      title: "Pediatric Dentistry",
      description:
        "Gentle and friendly dental care that helps children build healthy habits and confident smiles.",
      tags: ["Children's Checkups", "Preventive Care"],
      color: "bg-surface-container-low",
    },
  ];

  const faqs = [
    {
      question: "How often should I visit the dentist?",
      answer:
        "Regular dental checkups are commonly recommended every six months. Your dentist may suggest a different schedule depending on your oral health and individual needs.",
    },
    {
      question: "Do you offer consultations before treatment?",
      answer:
        "Yes. A consultation helps the dental team understand your concerns, examine your oral health, and discuss suitable treatment options.",
    },
    {
      question: "How can I book a dental appointment?",
      answer:
        "You can request an appointment through our contact page or call the clinic directly. Our team will help you find a suitable appointment time.",
    },
    {
      question: "Are dental treatments painful?",
      answer:
        "Comfort depends on the type of treatment and individual circumstances. Our dental team discusses available comfort measures and explains the procedure before treatment.",
    },
  ];

  return (
    <div className="overflow-hidden bg-surface">
      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative bg-surface-container-low">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-2 lg:py-24">
          {/* Left Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-warm bg-surface px-4 py-2">
              <span className="material-symbols-outlined text-lg text-success">
                medical_services
              </span>

              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Our Dental Services
              </span>
            </div>

            <h1 className="font-heading text-5xl leading-[1.1] tracking-tight text-primary sm:text-6xl lg:text-7xl">
              Exceptional Care.
              <span className="mt-2 block italic text-success">
                Every Smile.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
              Discover comprehensive dental care designed around your comfort,
              confidence, and long-term oral health.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-success hover:text-white"
              >
                Book Your Visit
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </Link>

              <a
                href="#all-services"
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-7 py-4 text-sm font-semibold text-primary transition-colors hover:bg-soft-blue"
              >
                Explore Services
              </a>
            </div>

            {/* Trust Points */}
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4">
              {[
                "Personalized Care",
                "Modern Technology",
                "Experienced Team",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg text-success">
                    check_circle
                  </span>

                  <span className="text-sm font-medium text-text-secondary">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-secondary/20 blur-3xl" />

            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border-warm bg-soft-blue">
              <img
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85"
                alt="Professional dental care"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-border-warm bg-surface p-5 shadow-card sm:left-8 sm:right-auto sm:min-w-[280px]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-blue text-success">
                  <span className="material-symbols-outlined text-2xl">
                    favorite
                  </span>
                </div>

                <div>
                  <h3 className="font-semibold text-primary">
                    Your Smile Matters
                  </h3>

                  <p className="mt-1 text-xs text-text-secondary">
                    Care designed around you
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          SERVICES INTRO
      ===================================== */}

      <section id="all-services" className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
                Complete Dental Solutions
              </span>

              <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
                Everything Your Smile
                <span className="block italic">Needs.</span>
              </h2>
            </div>

            <p className="max-w-md text-base leading-8 text-text-secondary">
              From preventive care to advanced dental treatments, explore
              services that support every stage of your dental journey.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-card"
              >
                {/* Card Top */}
                <div>
                  <div className="mb-7 flex items-center justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${service.color} text-success transition-colors duration-300 group-hover:bg-secondary`}
                    >
                      <span className="material-symbols-outlined text-3xl">
                        {service.icon}
                      </span>
                    </div>

                    <span className="font-heading text-3xl text-border-subtle">
                      {service.id}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl text-primary">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-text-secondary">
                    {service.description}
                  </p>

                  {/* Service Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border-subtle bg-surface-container-low px-3 py-1.5 text-xs font-medium text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Bottom */}
                <Link
                  to="/contact"
                  className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-success"
                >
                  Book Consultation
                  <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          WHY CHOOSE OUR CARE
      ===================================== */}

      <section className="bg-soft-blue py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          {/* Image */}
          <div className="relative">
            <div className="absolute -bottom-5 -left-5 -z-10 h-full w-full rounded-3xl bg-secondary/20" />

            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-border-subtle">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                alt="Modern dental clinic"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
              The Dentora Difference
            </span>

            <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
              A Better Experience
              <span className="block italic">At Every Visit.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-text-secondary">
              We believe great dental care starts with listening. Our approach
              combines modern dentistry with a thoughtful, patient-first
              experience.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  icon: "person_check",
                  title: "Care That Understands You",
                  description: "Your concerns, goals, and comfort come first.",
                },
                {
                  icon: "biotech",
                  title: "Modern Dental Technology",
                  description:
                    "Technology that supports accurate diagnosis and treatment planning.",
                },
                {
                  icon: "sentiment_satisfied",
                  title: "Comfortable Environment",
                  description:
                    "A welcoming space designed to help you feel at ease.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-success">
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

      {/* =====================================
          TREATMENT PROCESS
      ===================================== */}

      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
              Your Dental Journey
            </span>

            <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
              Simple Steps.
              <span className="block italic">Beautiful Smiles.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-text-secondary">
              Your dental journey should feel clear and comfortable from the
              very first conversation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                icon: "calendar_month",
                title: "Book Your Visit",
                description:
                  "Choose a convenient time and tell us about your dental concerns.",
              },
              {
                number: "02",
                icon: "clinical_notes",
                title: "Meet Your Dentist",
                description:
                  "Discuss your concerns and receive a personalized dental assessment.",
              },
              {
                number: "03",
                icon: "sentiment_satisfied",
                title: "Begin Your Care",
                description:
                  "Explore suitable treatment options and take the next step toward your smile.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-border-subtle bg-surface-container-low p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-success">
                    <span className="material-symbols-outlined text-3xl">
                      {step.icon}
                    </span>
                  </div>

                  <span className="font-heading text-4xl text-border-subtle">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-heading text-2xl text-primary">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          FAQ SECTION
      ===================================== */}

      <section className="bg-surface-container-low py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 md:px-8 lg:grid-cols-2">
          {/* FAQ Intro */}
          <div>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
              Frequently Asked Questions
            </span>

            <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
              Questions?
              <span className="block italic">We Have Answers.</span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-8 text-text-secondary">
              Find answers to common questions about our dental services and
              appointment process.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-success"
            >
              Have another question?
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-border-subtle bg-surface"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-primary">
                    {faq.question}
                  </span>

                  <span className="material-symbols-outlined shrink-0 text-success">
                    {activeFaq === index ? "remove" : "add"}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    activeFaq === index
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-7 text-text-secondary">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="bg-primary py-20 text-white lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-secondary">
              Your Smile Journey
            </span>

            <h2 className="font-heading text-4xl leading-tight sm:text-5xl">
              Ready for a Smile
              <span className="block italic">You Love?</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-soft-blue">
              Let our team help you explore the right dental care for your
              needs.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Schedule Your Visit
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServicePage;
