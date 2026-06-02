import { HeartPulse } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-[#edf3f2] px-8 py-16 lg:px-20">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        
        {/* Left Content */}
        <div>
          <div className="mb-8 inline-flex rounded-full bg-teal-200 px-5 py-2 text-sm font-semibold text-slate-800">
            Trusted by 50,000+ patients
          </div>

          <h1 className="mb-6 text-6xl font-bold leading-tight text-slate-900">
            Your health, our
            <br />
            <span className="text-teal-600">priority.</span>
          </h1>

          <p className="mb-10 max-w-xl text-2xl leading-relaxed text-slate-600">
            From routine checkups to specialized treatments, our team
            delivers compassionate, evidence-based care tailored to you.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="rounded-2xl bg-teal-600 px-10 py-5 text-xl font-semibold text-white transition hover:bg-teal-700">
              Book Appointment
            </button>

            <button className="rounded-2xl border border-slate-300 bg-transparent px-10 py-5 text-xl font-semibold text-slate-900 transition hover:bg-white">
              Our Services
            </button>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="flex justify-center">
          <div className="flex h-[640px] w-full max-w-[640px] items-center justify-center rounded-[32px] bg-gradient-to-br from-[#9fe1ce] to-[#97d0d2]">
            <HeartPulse
              size={180}
              strokeWidth={2.5}
              className="text-teal-600"
            />
          </div>
        </div>
      </div>
    </section>
  );
}