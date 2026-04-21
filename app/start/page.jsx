export default function StartPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
          
          <a href="/" className="flex items-center gap-3">
            <img
              src="/GSDS_logo_final.png"
              alt="Garden State Document Services"
              className="h-28 md:h-36 w-auto object-contain"
            />
          </a>

          <a
            href="/"
            className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-green-300 hover:text-green-700"
          >
            Back to Home
          </a>
        </div>
      </header>

      {/* HERO + FORM */}
      <main>
        <section className="relative overflow-hidden">

          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-slate-50" />
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-green-100/50 blur-3xl" />
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">

            {/* LEFT SIDE */}
            <div>
              <div className="inline-flex items-center rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-medium text-green-700 shadow-sm">
                Start your request securely
              </div>

              <h1 className="mt-6 max-w-2xl font-serif text-5xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-6xl">
                Request document preparation services.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Complete the short intake form below and we will follow up with next steps, pricing, and the information needed to begin preparing your documents.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Fast turnaround",
                  "Flat-rate pricing",
                  "Clear next steps",
                  "Confidential service",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm ring-1 ring-slate-100">
                    <div className="h-2.5 w-2.5 rounded-full bg-green-600" />
                    <p className="text-sm font-medium text-slate-700">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[1.75rem] bg-slate-50 p-8 ring-1 ring-slate-100">
                <h2 className="font-serif text-2xl font-semibold text-slate-900">Important Notice</h2>
                <p className="mt-4 leading-7 text-slate-600">
                  Garden State Document Services provides non-attorney document preparation services only. We do not provide legal advice, legal strategy, or legal representation.
                </p>
                <p className="mt-4 leading-7 text-slate-600">
                  All documents are prepared based solely on the information provided by the client.
                </p>
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div className="rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-200/60 ring-1 ring-slate-200">

              <form
                className="space-y-5"
                action="https://api.web3forms.com/submit"
                method="POST"
              >
                {/* REQUIRED HIDDEN FIELDS */}
                <input
                  type="hidden"
                  name="access_key"
                  value="749f0c8b-07b4-4238-b239-16309031144a"
                />
                <input
                  type="hidden"
                  name="subject"
                  value="New Document Request Submission"
                />

                {/* NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Full Name
                  </label>
                  <input
                    name="fullName"
                    type="text"
                    placeholder="Your full name"
                    className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                    required
                  />
                </div>

                {/* EMAIL + PHONE */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Email Address
                    </label>
                    <input
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Phone Number
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="(555) 555-5555"
                      className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                      required
                    />
                  </div>
                </div>

                {/* STATE + TIMELINE */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    name="state"
                    placeholder="State"
                    className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                  />

                  <select
                    name="urgency"
                    className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                  >
                    <option>Not urgent</option>
                    <option>2-3 days</option>
                    <option>24 hours</option>
                  </select>
                </div>

                {/* SERVICE */}
                <select
                  name="service"
                  required
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                >
                  <option value="">Select a service</option>
                  <option>Divorce Documents</option>
                  <option>Name Change</option>
                  <option>Expungements</option>
                  <option>LLC Formation</option>
                  <option>Affidavits</option>
                  <option>Immigration Forms</option>
                  <option>Other</option>
                </select>

                {/* DESCRIPTION */}
                <textarea
                  name="details"
                  rows="5"
                  placeholder="Tell us what you need..."
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                  required
                />

                {/* DISCLAIMER */}
                <label className="flex items-start gap-3 text-sm text-slate-600">
                  <input type="checkbox" required />
                  <span>
                    I understand this is not a law firm and no legal advice is provided.
                  </span>
                </label>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-green-600 px-6 py-4 font-semibold text-white hover:bg-green-700"
                >
                  Submit Request
                </button>

              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-500 flex flex-col gap-2 lg:flex-row lg:justify-between">
          <p>© 2026 Garden State Document Services</p>
          <p>Non-attorney document preparation services. No legal advice provided.</p>
        </div>
      </footer>

    </div>
  );
}