const doctors = [
  {
    initials: "AK",
    name: "Dr. Aisha Khan",
    specialty: "Cardiologist",
    experience: "15+ years experience",
  },
  {
    initials: "ML",
    name: "Dr. Marcus Lee",
    specialty: "Neurologist",
    experience: "12+ years experience",
  },
  {
    initials: "SR",
    name: "Dr. Sofia Reyes",
    specialty: "Pediatrician",
    experience: "10+ years experience",
  },
  {
    initials: "JO",
    name: "Dr. James Okafor",
    specialty: "Orthopedic Surgeon",
    experience: "18+ years experience",
  },
  {
    initials: "MT",
    name: "Dr. Mei Tanaka",
    specialty: "Ophthalmologist",
    experience: "9+ years experience",
  },
  {
    initials: "LB",
    name: "Dr. Liam Brown",
    specialty: "General Physician",
    experience: "20+ years experience",
  },
];

export default function DoctorsSection() {
  return (
    <section className="bg-[#eef5f4] py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="mb-5 text-5xl md:text-6xl font-bold text-slate-900">
            Meet Our Doctors
          </h2>

          <p className="max-w-3xl text-xl text-slate-600">
            A multidisciplinary team committed to delivering exceptional,
            personalized care.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Avatar */}
              <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-teal-600 to-teal-300 text-2xl font-semibold text-white">
                {doctor.initials}
              </div>

              {/* Name */}
              <h3 className="mb-2 text-2xl font-semibold text-slate-900">
                {doctor.name}
              </h3>

              {/* Specialty */}
              <p className="mb-3 text-lg text-teal-600">
                {doctor.specialty}
              </p>

              {/* Experience */}
              <p className="text-base text-slate-500">
                {doctor.experience}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}