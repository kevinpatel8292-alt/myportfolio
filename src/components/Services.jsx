import { memo } from "react";

const serviceData = [
  {
    icon: "🎨",
    title: "UI Design",
    description:
      "Craft pixel-perfect interfaces with utility-first Tailwind classes that scale beautifully across every breakpoint.",
    color: "from-purple-500 to-violet-600",
    glow: "group-hover:shadow-purple-500/30",
  },
  {
    icon: "⚛️",
    title: "React Architecture",
    description:
      "Build scalable component trees wrapped in React.memo to eliminate unnecessary re-renders and maximise performance.",
    color: "from-indigo-500 to-blue-600",
    glow: "group-hover:shadow-indigo-500/30",
  },
  {
    icon: "📱",
    title: "Responsive Layouts",
    description:
      "Mobile-first design using sm, md, lg, and xl breakpoints ensures a flawless experience on any device.",
    color: "from-violet-500 to-purple-600",
    glow: "group-hover:shadow-violet-500/30",
  },
  {
    icon: "⚡",
    title: "Performance",
    description:
      "Vite-powered bundling with tree-shaking and memoised components deliver lightning-fast load times.",
    color: "from-pink-500 to-rose-600",
    glow: "group-hover:shadow-pink-500/30",
  },
  {
    icon: "🔧",
    title: "Component System",
    description:
      "Reusable, self-contained components with clear prop interfaces and zero prop-drilling for a maintainable codebase.",
    color: "from-emerald-500 to-teal-600",
    glow: "group-hover:shadow-emerald-500/30",
  },
  {
    icon: "🚀",
    title: "Deployment Ready",
    description:
      "Production-optimised builds via Vite with code-splitting and chunk hashing for cache-efficient delivery.",
    color: "from-amber-500 to-orange-600",
    glow: "group-hover:shadow-amber-500/30",
  },
];

const ServiceCard = memo(function ServiceCard({ icon, title, description, color, glow }) {
  return (
    <div
      className={`group relative bg-slate-900/80 border border-white/10 rounded-2xl p-6 sm:p-7 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${glow}`}
    >
      {/* Icon gradient bg */}
      <div
        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-2xl mb-5 shadow-lg`}
      >
        {icon}
      </div>

      <h3 className="text-white font-bold text-lg sm:text-xl mb-3">{title}</h3>
      <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{description}</p>

      {/* Hover arrow */}
      <div className="mt-5 flex items-center gap-1 text-purple-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        Learn more
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
});

const Services = memo(function Services() {
  return (
    <section id="services" className="bg-slate-950 py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Everything you need to build modern, responsive React applications with
            Tailwind CSS and best-practice performance patterns.
          </p>
        </div>

        {/* Cards grid — 1 col on mobile, 2 on sm, 3 on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {serviceData.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
});

export default Services;
