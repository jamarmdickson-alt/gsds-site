export default function HomePage() {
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
            href="/start"
            className="rounded-2xl bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-green-700"
          >
            Start Request
          </a>
        </div>
      </header>

      {/* HERO */}
      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-slate-50" />

          <div className="relative mx-auto max-w-6xl px-6 py-20 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="font-serif text-5xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-6xl">
                Garden State Document Services
              </h1>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                Fast, accurate, and affordable document preparation services for individuals and small businesses.
              </p>

              <div className="mt-8">
                <a
                  href="/start"
                  className="inline-block rounded-2xl bg-green-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-green-100 transition hover:bg-green-700"
                >
                  Start Your Request
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="text-3xl font-semibold text-slate-900">Services</h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Divorce Documents",
                "Name Change",
                "Expungements",
                "LLC Formation",
                "Affidavits",
                "Immigration Forms",
              ].map((service) => (
                <div
                  key={service}
                  className="rounded-2xl bg-white px-6 py-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md"
                >
                  <p className="text-base font-semibold text-slate-800">
                    {service}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl text-center px-6">
            <h2 className="text-3xl font-semibold text-slate-900">
              Ready to get started?
            </h2>

            <p className="mt-4 text-slate-600">
              Submit your request and we’ll guide you through the next steps.
            </p>

            <div className="mt-8">
              <a
                href="/start"
                className="inline-block rounded-2xl bg-green-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-green-100 transition hover:bg-green-700"
              >
                Start Your Request
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-500 lg:px-8 flex flex-col gap-2 lg:flex-row lg:justify-between">
          <p>© 2026 Garden State Document Services</p>
          <p>Non-attorney document preparation services. No legal advice provided.</p>
        </div>
      </footer>
    </div>
  );
}