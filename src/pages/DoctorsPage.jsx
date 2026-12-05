import React from "react";
import { Link } from "react-router";

const DoctorsPage = () => {
  const doctors = [
    {
      name: "Dr. Aarav Mehta",
      role: "Chief Dental Surgeon",
      qualification: "BDS, MDS",
      experience: "15+ Years Experience",
      specialization: "General Dentistry",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85",
      description:
        "Dedicated to comprehensive dental care, preventive treatments, and creating comfortable patient experiences.",
      featured: true,
    },
    {
      name: "Dr. Ananya Sharma",
      role: "Cosmetic Dentist",
      qualification: "BDS, MDS",
      experience: "10+ Years Experience",
      specialization: "Cosmetic Dentistry",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85",
      description:
        "Focused on smile aesthetics, personalized cosmetic treatments, and helping patients feel confident.",
    },
    {
      name: "Dr. Rohan Kapoor",
      role: "Orthodontist",
      qualification: "BDS, MDS",
      experience: "8+ Years Experience",
      specialization: "Orthodontics",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=85",
      description:
        "Specializes in teeth alignment, bite correction, and modern orthodontic treatment planning.",
    },
    {
      name: "Dr. Meera Patel",
      role: "Pediatric Dentist",
      qualification: "BDS, MDS",
      experience: "7+ Years Experience",
      specialization: "Pediatric Dentistry",
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=85",
      description:
        "Provides gentle dental care for children and helps families build healthy oral hygiene habits.",
    },
    {
      name: "Dr. Kabir Singh",
      role: "Dental Implant Specialist",
      qualification: "BDS, MDS",
      experience: "12+ Years Experience",
      specialization: "Implant Dentistry",
      image:
        "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=700&q=85",
      description:
        "Focused on restorative dentistry and treatment planning for patients with missing teeth.",
    },
    {
      name: "Dr. Ishita Verma",
      role: "Endodontist",
      qualification: "BDS, MDS",
      experience: "9+ Years Experience",
      specialization: "Root Canal Treatment",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85",
      description:
        "Dedicated to preserving natural teeth through careful diagnosis and endodontic treatment.",
    },
  ];

  const values = [
    {
      icon: "workspace_premium",
      title: "Experienced Professionals",
      description:
        "A team of dental professionals with varied clinical experience and areas of focus.",
    },
    {
      icon: "person_check",
      title: "Patient-First Approach",
      description:
        "We listen to your concerns and explain treatment options before proceeding.",
    },
    {
      icon: "biotech",
      title: "Modern Dental Practices",
      description:
        "Thoughtful use of modern dental technology to support diagnosis and treatment.",
    },
    {
      icon: "favorite",
      title: "Comfortable Care",
      description:
        "A welcoming environment designed to make your dental visit feel reassuring.",
    },
  ];

  return (
    <div className="overflow-hidden bg-surface">
      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="bg-surface-container-low py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          {/* Content */}
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-warm bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-wider text-success">
              <span className="material-symbols-outlined text-lg">
                medical_services
              </span>
              Meet Our Doctors
            </span>

            <h1 className="font-heading text-5xl leading-[1.1] tracking-tight text-primary sm:text-6xl lg:text-7xl">
              Skilled Hands.
              <span className="mt-2 block italic text-success">
                Caring Hearts.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
              Meet the dental professionals who bring knowledge, compassion, and
              thoughtful care to every smile.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-success hover:text-white"
              >
                Book a Consultation
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </Link>

              <a
                href="#our-doctors"
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-7 py-4 text-sm font-semibold text-primary transition-colors hover:bg-soft-blue"
              >
                Explore Our Team
              </a>
            </div>

            {/* Trust Points */}
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {["Experienced Team", "Patient-Focused", "Modern Dentistry"].map(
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

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-secondary/20 blur-3xl" />

            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border-warm bg-soft-blue">
              <img
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85"
                alt="Dental professionals at a modern clinic"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-border-warm bg-surface p-5 shadow-card sm:left-8 sm:right-auto sm:min-w-[270px]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-blue text-success">
                  <span className="material-symbols-outlined text-2xl">
                    groups
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-2xl text-primary">
                    12+ Specialists
                  </h3>

                  <p className="mt-1 text-xs text-text-secondary">
                    Working Together for Your Smile
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          DOCTORS INTRO
      ===================================== */}

      <section id="our-doctors" className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
                The People Behind Your Smile
              </span>

              <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
                Meet Your
                <span className="block italic">Dental Care Team.</span>
              </h2>
            </div>

            <p className="max-w-md text-base leading-8 text-text-secondary">
              Our team brings together different areas of dental expertise to
              help you explore the care you need.
            </p>
          </div>

          {/* Doctors Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <article
                key={doctor.name}
                className={`group overflow-hidden rounded-2xl border border-border-warm bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-card ${
                  doctor.featured ? "lg:border-secondary" : ""
                }`}
              >
                {/* Doctor Image */}
                <div className="relative aspect-[4/4.2] overflow-hidden bg-soft-blue">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/40 to-transparent" />

                  {/* Specialization Badge */}
                  <div className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-primary/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                    {doctor.specialization}
                  </div>
                </div>

                {/* Doctor Details */}
                <div className="p-6">
                  <h3 className="font-heading text-2xl text-primary">
                    {doctor.name}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-success">
                    {doctor.role}
                  </p>

                  {/* Qualification */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-full border border-border-subtle bg-surface-container-low px-3 py-1.5 text-xs font-medium text-text-secondary">
                      {doctor.qualification}
                    </span>

                    <span className="rounded-full border border-border-subtle bg-surface-container-low px-3 py-1.5 text-xs font-medium text-text-secondary">
                      {doctor.experience}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-text-secondary">
                    {doctor.description}
                  </p>

                  {/* Bottom Link */}
                  <div className="mt-6 border-t border-border-subtle pt-5">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-success"
                    >
                      Book Consultation
                      <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-1">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          WHY TRUST OUR DOCTORS
      ===================================== */}

      <section className="bg-soft-blue py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-success">
              Our Commitment
            </span>

            <h2 className="font-heading text-4xl leading-tight text-primary sm:text-5xl">
              Expertise With
              <span className="block italic">A Personal Touch.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-text-secondary">
              Great dental care is about more than treatment. It is about trust,
              communication, and understanding what matters to every patient.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.title}
                className="group rounded-2xl border border-border-subtle bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-soft-blue text-success transition-colors duration-300 group-hover:bg-secondary">
                  <span className="material-symbols-outlined text-3xl">
                    {value.icon}
                  </span>
                </div>

                <h3 className="font-heading text-xl text-primary">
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
          DOCTOR CONSULTATION CTA
      ===================================== */}

      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-primary px-7 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
            {/* Decorative Circles */}
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />

            <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-secondary">
                  We're Here for You
                </span>

                <h2 className="font-heading text-4xl leading-tight sm:text-5xl">
                  Meet Your Dentist.
                  <span className="block italic">
                    Start Your Smile Journey.
                  </span>
                </h2>

                <p className="mt-5 text-base leading-8 text-soft-blue">
                  Have questions about your dental health? Schedule a
                  consultation and talk with our team.
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Book an Appointment
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DoctorsPage;
