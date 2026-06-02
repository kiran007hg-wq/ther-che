export default function AboutSection() {
  const stats = [
    {
      value: "50K+",
      label: "Patients served",
    },
    {
      value: "120+",
      label: "Medical staff",
    },
    {
      value: "20+",
      label: "Specialties",
    },
  ];

  const values = [
    "Patient-first care",
    "Clinical excellence",
    "Integrity and transparency",
    "Continuous innovation",
  ];

  return (
    <section className="bg-[#eef5f4] py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* Heading */}
        <div className="max-w-5xl">
          <h2 className="mb-6 text-5xl font-bold text-slate-900 md:text-6xl">
            About Vitalia Care
          </h2>

          <p className="mb-16 text-xl leading-relaxed text-slate-600">
            Founded in 2008, Vitalia Care has grown into one of the
            region's most trusted multispecialty healthcare providers.
            We believe great medicine starts with listening.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-16 grid gap-8 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl bg-[#d9efea] px-10 py-12 text-center"
            >
              <h3 className="mb-2 text-5xl font-bold text-teal-700">
                {stat.value}
              </h3>

              <p className="text-lg text-slate-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Mission */}
        <div className="mb-14">
          <h3 className="mb-6 text-4xl font-semibold text-slate-900">
            Our Mission
          </h3>

          <p className="max-w-5xl text-xl leading-relaxed text-slate-600">
            To make high-quality healthcare accessible,
            compassionate, and rooted in evidence — for every
            patient, every day.
          </p>
        </div>

        {/* Values */}
        <div>
          <h3 className="mb-6 text-4xl font-semibold text-slate-900">
            Our Values
          </h3>

          <ul className="space-y-4 text-xl text-slate-600">
            {values.map((value) => (
              <li
                key={value}
                className="flex items-center gap-4"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-slate-500"></span>
                {value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}