import React, { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Static UI only - no backend/API
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const clinicDetails = [
    {
      icon: "call",
      title: "Phone Number",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      icon: "mail",
      title: "Email Address",
      value: "hello@dentora.example",
      href: "mailto:hello@dentora.example",
    },
    {
      icon: "location_on",
      title: "Clinic Address",
      value: "123 Wellness Avenue, Bhopal, Madhya Pradesh",
    },
    {
      icon: "schedule",
      title: "Opening Hours",
      value: "Monday – Saturday: 9:00 AM – 7:00 PM",
    },
  ];

  return (
    <main className="min-h-screen bg-pure-white text-text-dark">
      {/* Hero Section */}
      <section className="border-b border-border-warm bg-warm-cream py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-deep/10 bg-teal-soft px-4 py-2 text-sm font-semibold text-teal-deep">
              <span className="material-symbols-outlined text-lg">chat</span>
              Get In Touch
            </span>

            <h1 className="font-headline text-4xl leading-tight tracking-tight text-deep-navy sm:text-5xl md:text-6xl">
              Contact <span className="text-teal-deep">DENTORA</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-text md:text-lg">
              Have a question about a treatment, insurance, or your upcoming
              visit? Reach out and our patient care coordinator will respond
              promptly.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 lg:grid-cols-12 lg:gap-10">
          {/* Left Side */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Clinic Details */}
            <div className="rounded-2xl border border-border-subtle bg-soft-blue p-6 sm:p-8">
              <div className="mb-7 flex items-center justify-between">
                <h2 className="font-headline text-2xl text-deep-navy sm:text-3xl">
                  Clinic Details
                </h2>

                <span className="material-symbols-outlined text-3xl text-teal-deep">
                  medical_services
                </span>
              </div>

              <div className="flex flex-col gap-6">
                {clinicDetails.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-pure-white text-teal-deep">
                      <span className="material-symbols-outlined text-xl">
                        {item.icon}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h3 className="mb-1 text-sm font-semibold text-deep-navy">
                        {item.title}
                      </h3>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="break-words text-sm leading-6 text-text-dark transition-colors hover:text-teal-deep"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm leading-6 text-text-dark">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="group relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-border-warm bg-warm-cream p-8 text-center">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-teal-soft/70 blur-2xl" />

              <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-soft-blue blur-2xl" />

              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-border-subtle bg-pure-white text-teal-deep shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
                <span className="material-symbols-outlined text-3xl">
                  location_on
                </span>
              </div>

              <h3 className="relative z-10 mt-5 font-headline text-xl text-deep-navy">
                123 Wellness Avenue
              </h3>

              <p className="relative z-10 mt-2 text-sm text-muted-text">
                Bhopal, Madhya Pradesh
              </p>

              <div className="relative z-10 mt-5 inline-flex items-center gap-2 rounded-full border border-border-warm bg-pure-white px-4 py-2 text-xs font-medium text-teal-deep">
                <span className="material-symbols-outlined text-base">
                  local_parking
                </span>
                Patient parking available
              </div>
            </div>

            {/* Quick Contact Card */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-pure-white p-6">
              <div>
                <p className="text-sm text-muted-text">
                  Need immediate assistance?
                </p>

                <h3 className="mt-1 font-headline text-xl text-deep-navy">
                  Talk to our team
                </h3>
              </div>

              <a
                href="tel:+919876543210"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-deep text-pure-white transition-transform hover:scale-105"
              >
                <span className="material-symbols-outlined">call</span>
              </a>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="rounded-2xl border border-border-warm bg-warm-cream p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="mb-8">
              <span className="text-sm font-semibold uppercase tracking-wider text-teal-deep">
                Send a message
              </span>

              <h2 className="mt-3 font-headline text-3xl leading-tight text-deep-navy sm:text-4xl">
                Send Us a Message
              </h2>

              <p className="mt-3 text-sm leading-6 text-muted-text">
                We typically reply within one business day.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name & Email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-deep-navy">
                    Your Name
                  </span>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Ankit Tiwari"
                    className="w-full rounded-xl border border-border-subtle bg-pure-white px-4 py-3.5 text-sm text-deep-navy placeholder:text-muted-text/70 outline-none transition-all focus:border-accent-teal focus:ring-4 focus:ring-accent-teal/10"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-deep-navy">
                    Email Address
                  </span>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="ankit@example.com"
                    className="w-full rounded-xl border border-border-subtle bg-pure-white px-4 py-3.5 text-sm text-deep-navy placeholder:text-muted-text/70 outline-none transition-all focus:border-accent-teal focus:ring-4 focus:ring-accent-teal/10"
                  />
                </label>
              </div>

              {/* Subject */}
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-deep-navy">
                  Subject
                </span>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Question about cosmetic consultation"
                  className="w-full rounded-xl border border-border-subtle bg-pure-white px-4 py-3.5 text-sm text-deep-navy placeholder:text-muted-text/70 outline-none transition-all focus:border-accent-teal focus:ring-4 focus:ring-accent-teal/10"
                />
              </label>

              {/* Message */}
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-deep-navy">
                  Message
                </span>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="How can our dental team help you?"
                  className="w-full resize-none rounded-xl border border-border-subtle bg-pure-white px-4 py-3.5 text-sm leading-6 text-deep-navy placeholder:text-muted-text/70 outline-none transition-all focus:border-accent-teal focus:ring-4 focus:ring-accent-teal/10"
                />
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-accent-teal px-7 py-4 text-sm font-semibold text-deep-navy transition-all duration-300 hover:bg-teal-deep hover:text-pure-white sm:w-fit"
              >
                Send Message
                <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-1">
                  arrow_forward
                </span>
              </button>
            </form>

            {/* Success Message */}
            {submitted && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-accent-teal/30 bg-teal-soft p-4">
                <span className="material-symbols-outlined mt-0.5 text-xl text-teal-deep">
                  check_circle
                </span>

                <div>
                  <h3 className="text-sm font-semibold text-deep-navy">
                    Message received!
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-text-dark">
                    Our patient coordinator will get back to you shortly.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-8 flex items-start gap-3 border-t border-border-warm pt-6">
              <span className="material-symbols-outlined text-lg text-teal-deep">
                verified_user
              </span>

              <p className="text-xs leading-5 text-muted-text">
                Your information is used only to respond to your inquiry. We
                respect your privacy and care about your comfort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-border-subtle bg-soft-blue py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="font-headline text-2xl text-deep-navy sm:text-3xl">
              Your smile deserves the best care.
            </h2>

            <p className="mt-2 text-sm text-muted-text">
              Let’s take the first step towards a healthier smile.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-deep-navy px-7 py-3.5 text-sm font-semibold text-pure-white transition-all hover:bg-teal-deep"
          >
            Book an Appointment
            <span className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </a>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
