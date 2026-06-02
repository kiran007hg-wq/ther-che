import {
  Stethoscope,
  ShieldCheck,
  Clock3,
  HeartPulse,
} from "lucide-react";

const features = [
  {
    icon: Stethoscope,
    title: "Expert Doctors",
    description: "Board-certified specialists across 20+ fields.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Sterile",
    description: "Hospital-grade hygiene and safety protocols.",
  },
  {
    icon: Clock3,
    title: "24/7 Emergency",
    description: "Round-the-clock urgent care availability.",
  },
  {
    icon: HeartPulse,
    title: "Patient First",
    description: "Personalized treatment plans for every patient.",
  },
];

export default function FeaturesSection() {
  return (
    <>
      <section className="bg-[#eef5f4] py-24">
        <div className="mx-auto max-w-7xl px-8">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <Icon
                    size={38}
                    className="mb-6 text-teal-600"
                    strokeWidth={2}
                  />

                  <h3 className="mb-4 text-3xl font-semibold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="text-xl leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-8 py-10 text-lg text-slate-600 md:flex-row">
          <p>
            © 2026 Vitalia Care. Compassionate care, always.
          </p>

          <p>
            24/7 Emergency:{" "}
            <span className="font-semibold text-teal-600">
              +1 (800) 555-0199
            </span>
          </p>
        </div>
      </footer>
    </>
  );
}