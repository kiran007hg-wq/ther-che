import { Heart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full">
            <Heart
              className="fill-teal-600 text-teal-600"
              size={28}
            />
          </div>
          <span className="text-3xl font-semibold text-teal-700">
            Vitalia Care
          </span>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-12">
          <ul className="flex items-center gap-10 text-lg font-medium text-gray-600">
            <li>
              <a
                href="/"
                className="transition hover:text-teal-700"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/services"
                className="transition hover:text-teal-700"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="/doctors"
                className="transition hover:text-teal-700"
              >
                Doctors
              </a>
            </li>
            <li>
              <a
                href="/about"
                className="transition hover:text-teal-700"
              >
                About
              </a>
            </li>
          </ul>

          {/* Contact Button */}
          <button className="rounded-2xl bg-teal-700 px-8 py-3 text-lg font-medium text-white transition hover:bg-teal-800">
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}