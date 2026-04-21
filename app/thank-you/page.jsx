export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          Request Received ✅
        </h1>

        <p className="mt-6 text-lg text-slate-600">
          Thank you for submitting your request to Garden State Document Services.
        </p>

        <p className="mt-4 text-lg text-slate-600">
          We are currently reviewing your information. You will receive a follow-up shortly with confirmed scope, pricing, a secure Square payment link, and an estimated turnaround time.
        </p>

        <p className="mt-4 text-sm text-slate-500">
          If your request is time-sensitive, please reply to our email and include your deadline.
        </p>

        <div className="mt-10">
          <a
            href="/"
            className="inline-block rounded-2xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}