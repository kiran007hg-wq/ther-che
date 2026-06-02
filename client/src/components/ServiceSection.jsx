import {
  Heart,
  Brain,
  Baby,
  Bone,
  Eye,
  Activity,
} from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Cardiology",
    description:
      "Comprehensive heart care with advanced diagnostics.",
  },
  {
    icon: Brain,
    title: "Neurology",
    description:
      "Treatment for brain, spine and nervous system.",
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description:
      "Caring for infants, children and adolescents.",
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description:
      "Bone, joint and muscle treatment and surgery.",
  },
  {
    icon: Eye,
    title: "Ophthalmology",
    description:
      "Complete eye care and vision correction.",
  },
  {
    icon: Activity,
    title: "General Medicine",
    description:
      "Primary care and preventive health screenings.",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-[#eef5f4] py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <h2 className="mb-6 text-6xl font-bold text-slate-900">
            Our Services
          </h2>

          <p className="text-2xl leading-relaxed text-slate-600">
            A full spectrum of medical specialties delivered by
            experienced teams using the latest technology.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Icon
                  size={42}
                  className="mb-8 text-teal-600"
                  strokeWidth={2}
                />

                <h3 className="mb-4 text-4xl font-semibold text-slate-900">
                  {service.title}
                </h3>

                <p className="text-xl leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}