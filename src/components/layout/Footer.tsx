import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8 text-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight leading-tight">
                  RUTURAJ UNIFORM
                </span>
                <span className="text-xs text-slate-400 uppercase tracking-widest font-medium">
                  Manufacturing
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Premium manufacturing solutions providing high-quality uniforms and
              textile products for educational institutions, businesses,
              healthcare organizations, and industrial clients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold tracking-wide text-sm uppercase mb-6 text-slate-300">
              Company
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <Link
                  href="/"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#products"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold tracking-wide text-sm uppercase mb-6 text-slate-300">
              Legal
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <Link
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div id="contact-info">
            <h3 className="font-semibold tracking-wide text-sm uppercase mb-6 text-slate-300">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-light mt-0.5 shrink-0" size={18} />
                <span className="text-slate-400 text-sm leading-relaxed">
                  172 Bhavani peth satara
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-light shrink-0" size={18} />
                <a
                  href="tel:+919130965715"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  +91 9130965715
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary-light shrink-0" size={18} />
                <a
                  href="mailto:patuakleavanti@gmail.com"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  patuakleavanti@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} RUTURAJ UNIFORM. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
