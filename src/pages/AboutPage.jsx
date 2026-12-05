import React from "react";
import { Link } from "react-router";

const AboutPage = () => {
  const values = [
    {
      icon: "flag",
      title: "Our Mission",
      description:
        "To deliver thoughtful, transparent, and patient-focused dental care that respects every patient's comfort and long-term oral health.",
      bg: "bg-soft-blue",
    },
    {
      icon: "visibility",
      title: "Our Vision",
      description:
        "To create a new standard for modern dentistry where clinical excellence and warm hospitality come together.",
      bg: "bg-surface-container-low",
    },
    {
      icon: "favorite",
      title: "Our Philosophy",
      description:
        "We believe in clear communication, personalized treatment plans, and preserving natural smiles whenever possible.",
      bg: "bg-soft-blue",
    },
  ];

  const stats = [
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
  ];

  const doctors = [
    {
      name: "Dr. Aarav Mehta",
      role: "Senior Dentist",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=85",
    },
  ];

  const team = [
    {
      name: "Dr. Aarav Mehta",
      role: "Senior Dentist",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=85",
    },
    {
      name: "Dr. Ananya Sharma",
      role: "Cosmetic Dentist",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=85",
    },
    {
      name: "Dr. Rohan Kapoor",
      role: "Orthodontist",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=85",
    },
    {
      name: "Dr. Meera Patel",
      role: "Pediatric Dentist",
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=85",
    },
  ];

  return (
    <div className="overflow-hidden bg-surface">
      {/* =====================================
          ABOUT HERO
      ===================================== */}

      <section className="border-b border-border-warm bg-surface-container-low py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
          {/* Content */}
          <div className="lg:col-span-6">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-warm bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-wider text-success">
              <span className="material-symbols-outlined text-lg">
                dentistry
              </span>
              About DENTORA
            </span>

            <h1 className="font-heading text-5xl leading-[1.1] tracking-tight text-primary sm:text-6xl lg:text-7xl">
              Thoughtful Dentistry.
              <span className="mt-2 block italic text-success">
                Built Around Trust.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
              At DENTORA, we believe dental care should feel comfortable,
              personal, and reassuring. Our approach combines modern dentistry
              with a calm environment where every smile receives thoughtful
              attention.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-success hover:text-white"
              >
                Get in Touch
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </Link>

              <Link
                to="/out-doctor"
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-7 py-4 text-sm font-semibold text-primary transition-colors hover:bg-soft-blue"
              >
                Meet Our Doctors
              </Link>
            </div>

            {/* Trust Points */}
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {["Patient First", "Modern Dentistry", "Personalized Care"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg text-success">
                      check_circle
                    </span>

                    <span className="text-sm font-medium text-text-secondary">
                      {item}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Image */}
          <div className="relative lg:col-span-6">
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-secondary/20 blur-3xl" />

            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border-warm bg-soft-blue">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                alt="Modern DENTORA dental clinic interior"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
            </div>

            {/* Floating Experience Card */}
            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-border-warm bg-surface p-5 shadow-card sm:left-8 sm:right-auto sm:min-w-[260px]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-blue text-success">
                  <span className="material-symbols-outlined text-2xl">
                    workspace_premium
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-2xl text-primary">
                    15+ Years
                  </h3>

                  <p className="mt-1 text-xs text-text-secondary">
                    Experience in Dental Care
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          OUR STORY
      ===================================== */}

      <section className="bg-surface py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -bottom-5 -left-5 -z-10 h-full w-full rounded-3xl bg-soft-blue" />

            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-border-subtle">
              <img
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85"
                alt="Dental professional providing patient care"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Small Floating Card */}
            <div className="absolute right-5 top-5 rounded-2xl border border-border-warm bg-surface/95 px-5 py-4 shadow-soft backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-3xl text-success">
                  sentiment_satisfied
                </span>

                <div>
                  <p className="text-sm font-semibold text-primary">
                    Your Comfort
                  </p>

                  <p className="text-xs text-text-secondary">
                    Always Comes First
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Story Content */}
          <div className="order-1 lg:order-2">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
              Our Story
            </span>

            <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
              Dentistry With
              <span className="block italic">A Human Touch.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-text-secondary">
              DENTORA was imagined as more than just a dental clinic. It is a
              place where people can feel understood, cared for, and confident
              about their oral health.
            </p>

            <p className="mt-5 text-base leading-8 text-text-secondary">
              We bring together modern dental practices, thoughtful treatment
              planning, and a welcoming environment to make every visit a better
              experience.
            </p>

            <p className="mt-5 text-base leading-8 text-text-secondary">
              From your first consultation to your ongoing dental care, our goal
              is to make every step feel clear, comfortable, and personal.
            </p>

            {/* Signature */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                <span className="material-symbols-outlined text-2xl">
                  favorite
                </span>
              </div>

              <div>
                <p className="font-heading text-xl italic text-primary">
                  Your Smile, Our Signature.
                </p>

                <p className="mt-1 text-xs text-text-secondary">
                  The DENTORA Philosophy
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          MISSION VISION PHILOSOPHY
      ===================================== */}

      <section className="bg-soft-blue py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
              What We Believe
            </span>

            <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
              Guided by Purpose.
              <span className="block italic">Driven by Care.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-text-secondary">
              Everything we do begins with a simple belief: every patient
              deserves thoughtful dental care.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className={`group rounded-2xl border border-border-subtle ${value.bg} p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card`}
              >
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-success transition-colors duration-300 group-hover:bg-secondary">
                  <span className="material-symbols-outlined text-3xl">
                    {value.icon}
                  </span>
                </div>

                <h3 className="font-heading text-2xl text-primary">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          STATISTICS
      ===================================== */}

      <section className="border-y border-border-subtle bg-surface-container py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 md:px-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-2 ${
                index !== 3 ? "lg:border-r lg:border-border-subtle lg:pr-6" : ""
              }`}
            >
              <span className="font-heading text-4xl text-primary sm:text-5xl">
                {stat.number}
              </span>

              <span className="text-sm text-text-secondary sm:text-base">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================
          OUR VALUES
      ===================================== */}

      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          {/* Content */}
          <div>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
              Our Commitment
            </span>

            <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
              Care You Can
              <span className="block italic">Feel Good About.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-text-secondary">
              A great dental experience is built on trust, transparency, and
              genuine care. These values guide every interaction at DENTORA.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  icon: "forum",
                  title: "Clear Communication",
                  description:
                    "We explain treatment options in a simple and understandable way.",
                },
                {
                  icon: "shield",
                  title: "Patient-Focused Care",
                  description:
                    "Your comfort and individual needs remain at the center of our approach.",
                },
                {
                  icon: "lightbulb",
                  title: "Thoughtful Treatment",
                  description:
                    "We focus on appropriate care and personalized treatment planning.",
                },
                {
                  icon: "handshake",
                  title: "Long-Term Relationships",
                  description:
                    "We believe dental care is a journey built through trust and consistency.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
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

          {/* Image */}
          <div className="relative">
            <div className="absolute -right-5 -top-5 -z-10 h-full w-full rounded-3xl bg-secondary/20" />

            <div className="aspect-[4/5] max-h-[600px] overflow-hidden rounded-3xl border border-border-subtle">
              <img
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85"
                alt="Dental care consultation"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          MEET OUR TEAM
      ===================================== */}

      <section className="bg-surface-container-low py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {/* Heading */}
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
                Meet Our Team
              </span>

              <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
                Guided by
                <span className="block italic">Experienced Clinicians.</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-text-secondary">
                Meet the specialists who bring knowledge, compassion, and
                thoughtful care to every dental journey.
              </p>
            </div>

            <Link
              to="/out-doctor"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-border-subtle bg-surface px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
            >
              Meet All Doctors
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((doctor) => (
              <article
                key={doctor.name}
                className="group overflow-hidden rounded-2xl border border-border-warm bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                {/* Doctor Image */}
                <div className="relative aspect-[4/4.5] overflow-hidden bg-soft-blue">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/30 to-transparent" />
                </div>

                {/* Doctor Info */}
                <div className="p-5">
                  <h3 className="font-heading text-xl text-primary">
                    {doctor.name}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-success">
                    {doctor.role}
                  </p>
                </div>
              </article>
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
              Let's Get Started
            </span>

            <h2 className="font-heading text-4xl leading-tight sm:text-5xl">
              Your Smile Deserves
              <span className="block italic">Thoughtful Care.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-soft-blue">
              Discover a dental experience centered around your comfort,
              confidence, and well-being.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Book Your Visit
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
