"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Factory,
  GraduationCap,
  Briefcase,
  HeartPlus,
  ArrowRight,
  ShieldCheck,
  Clock,
  ThumbsUp,
  Settings,
  Users,
  MessageSquare,
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* SECTION 1: HERO */}
      <section className="relative w-full h-[600px] sm:h-[700px] flex items-center bg-slate-900 border-b-8 border-primary">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2940&auto=format&fit=crop"
            alt="Professional uniform manufacturing"
            fill
            className="object-cover opacity-30 select-none pointer-events-none"
            priority
          />
        </div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 tracking-tight">
              Premium Uniform Manufacturing Solutions
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl leading-relaxed">
              RUTURAJ UNIFORM provides high-quality uniforms and textile products
              for educational institutions, businesses, healthcare organizations,
              and industrial clients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#contact"
                className="bg-primary hover:bg-primary-dark text-white font-medium px-8 py-4 rounded-sm transition-colors text-center shadow-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT COMPANY */}
      <section id="about" className="py-20 lg:py-28 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
                About RUTURAJ UNIFORM
              </h2>
              <div className="w-20 h-1.5 bg-primary mb-8 rounded-full"></div>
              <p className="text-lg text-slate-700 leading-relaxed mb-8">
                RUTURAJ UNIFORM is a registered manufacturing business focused on
                delivering premium quality uniforms and textile products. We serve
                schools, colleges, businesses, healthcare organizations, and
                industrial clients with reliable manufacturing standards and
                customer-focused service across India.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Quality Materials",
                  "Reliable Manufacturing",
                  "Custom Solutions",
                  "Timely Delivery",
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary-light shrink-0" size={20} />
                    <span className="font-medium text-slate-800">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-sm overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2940&auto=format&fit=crop"
                alt="Manufacturing facility"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PRODUCTS */}
      <section id="products" className="py-20 lg:py-28 bg-surface border-y border-slate-100">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Our Products
            </h2>
            <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full"></div>
            <p className="text-slate-600 text-lg">
              We manufacture a wide range of specialized uniforms and garments
              tailored to the operational needs of different industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "School Uniforms",
                desc: "Durable and comfortable daily wear for students.",
                img: "https://images.unsplash.com/photo-1577908323689-53e990c74a00?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "College Uniforms",
                desc: "Smart, professional attire for higher education.",
                img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Corporate Uniforms",
                desc: "Professional workwear reflecting your brand identity.",
                img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Hospital Uniforms",
                desc: "Hygienic, functional scrubs and lab coats.",
                img: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Industrial Workwear",
                desc: "Heavy-duty safety garments for factory environments.",
                img: "https://images.unsplash.com/photo-1504917595217-d4f400b0f695?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Custom Textile Products",
                desc: "Tailor-made bulk orders based on your specific requirements.",
                img: "https://images.unsplash.com/photo-1618220179428-22790b46a0eb?q=80&w=800&auto=format&fit=crop",
              },
            ].map((product, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-sm overflow-hidden hover:shadow-lg transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={product.img}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {product.title}
                  </h3>
                  <p className="text-slate-600 mb-6">{product.desc}</p>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary-dark transition-colors"
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE US */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Why Choose RUTURAJ UNIFORM
            </h2>
            <div className="w-20 h-1.5 bg-primary mb-6 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Quality Manufacturing",
                desc: "Consistent production standards and rigorous quality control for every piece.",
                icon: <ShieldCheck className="text-primary mb-4" size={32} />,
              },
              {
                title: "Custom Design Options",
                desc: "Uniform solutions tailored precisely to client size and branding requirements.",
                icon: <Settings className="text-primary mb-4" size={32} />,
              },
              {
                title: "Timely Delivery",
                desc: "Reliable production schedules ensuring you get your uniforms exactly when needed.",
                icon: <Clock className="text-primary mb-4" size={32} />,
              },
              {
                title: "Professional Service",
                desc: "Responsive communication and dedicated customer support at every stage.",
                icon: <MessageSquare className="text-primary mb-4" size={32} />,
              },
              {
                title: "Competitive Pricing",
                desc: "Cost-effective manufacturing solutions without compromising on material quality.",
                icon: <ThumbsUp className="text-primary mb-4" size={32} />,
              },
              {
                title: "Long-Term Partnerships",
                desc: "We focus on building lasting business relationships with recurring clients.",
                icon: <Users className="text-primary mb-4" size={32} />,
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-8 border border-slate-100 bg-slate-50 rounded-sm hover:border-primary/30 transition-colors"
              >
                {feature.icon}
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: INDUSTRIES WE SERVE */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-100">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Industries We Serve
            </h2>
            <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Schools", icon: <GraduationCap size={24} /> },
              { name: "Colleges", icon: <GraduationCap size={24} /> },
              { name: "Hospitals", icon: <HeartPlus size={24} /> },
              { name: "Corporate Offices", icon: <Briefcase size={24} /> },
              { name: "Factories", icon: <Factory size={24} /> },
              { name: "Industrial", icon: <Settings size={24} /> },
              { name: "Coaching Institutes", icon: <Users size={24} /> },
              { name: "Service Businesses", icon: <ThumbsUp size={24} /> },
            ].map((industry, idx) => (
              <div
                key={idx}
                className="p-6 border border-slate-200 rounded-sm text-center flex flex-col items-center justify-center gap-3 hover:bg-surface hover:border-primary transition-colors cursor-default"
              >
                <div className="text-primary">{industry.icon}</div>
                <span className="font-semibold text-slate-800">{industry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FAQ */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="container max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "What types of uniforms do you manufacture?",
                a: "We manufacture a comprehensive range of uniforms including school wear, corporate attire, hospital scrubs, industrial safety wear, and custom garments based on client specifications.",
              },
              {
                q: "Do you provide custom branding?",
                a: "Yes, we offer custom embroidery and printing services to include your organization's logo and branding on the uniforms.",
              },
              {
                q: "Can you handle bulk orders?",
                a: "Absolutely. As a manufacturing company, we are fully equipped to handle large-scale bulk orders while maintaining consistent fabric quality and timely delivery.",
              },
              {
                q: "What is the average delivery timeline?",
                a: "Delivery timelines depend on the order volume and customization requirements. Standard orders are typically fulfilled within 2-4 weeks. We will provide an exact timeline during the quote process.",
              },
              {
                q: "Do you supply across India?",
                a: "Yes, we ship and supply our uniform products to organizations and businesses throughout India via reliable logistic partners.",
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-6 border border-slate-200 rounded-sm">
                <h3 className="font-bold text-lg text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CONTACT */}
      <section id="contact" className="py-20 lg:py-28 bg-white border-t border-slate-200">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
              Contact Us
            </h2>
            <div className="w-20 h-1.5 bg-primary mx-auto mb-8 rounded-full"></div>
            <p className="text-lg text-slate-600 mb-12">
              Ready to discuss your manufacturing requirements? Get in touch with
              RUTURAJ UNIFORM today for a professional consultation and quote.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left bg-surface border border-slate-200 p-8 md:p-12 rounded-sm">
              <div>
                <h4 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-2">
                  Company Name
                </h4>
                <p className="text-xl font-bold text-slate-900">
                  RUTURAJ UNIFORM
                </p>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-2">
                  Business Address
                </h4>
                <p className="text-lg text-slate-800">
                  172 Bhavani peth satara
                </p>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-2">
                  Phone Number
                </h4>
                <a
                  href="tel:+919130965715"
                  className="text-primary hover:text-primary-dark font-medium text-lg transition-colors"
                >
                  +91 9130965715
                </a>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-2">
                  Email
                </h4>
                <a
                  href="mailto:patuakleavanti@gmail.com"
                  className="text-primary hover:text-primary-dark font-medium text-lg transition-colors"
                >
                  patuakleavanti@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
