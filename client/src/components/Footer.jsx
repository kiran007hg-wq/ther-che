export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-8 py-10 text-lg md:flex-row">
        
        <p className="text-slate-600">
          © 2026 Vitalia Care. Compassionate care, always.
        </p>

        <p className="text-slate-600">
          24/7 Emergency:{" "}
          <a
            href="tel:+18005550199"
            className="font-semibold text-teal-600 hover:underline"
          >
            +1 (800) 555-0199
          </a>
        </p>

      </div>
    </footer>
  );
}