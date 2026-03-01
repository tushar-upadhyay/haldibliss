const pillars = [
  {
    icon: "🌿",
    title: "100% Organic",
    desc: "Every ingredient is certified organic — no pesticides, no synthetics, ever.",
  },
  {
    icon: "🚜",
    title: "Farm-to-Table",
    desc: "Sourced directly from small Indian farms. Fresh, traceable, and fair.",
  },
  {
    icon: "✨",
    title: "Potent & Pure",
    desc: "No fillers, no additives. Full-spectrum nutrients preserved naturally.",
  },
  {
    icon: "📜",
    title: "Ayurvedic Formulas",
    desc: "Ancient wisdom backed by modern science. Formulated by Ayurvedic experts.",
  },
];

export default function WhyHaldiBliss() {
  return (
    <section className="bg-spice-900 text-cream py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-center uppercase tracking-widest mb-12 text-haldi-300">
          Why HaldiBliss?
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {pillars.map((p) => (
            <div key={p.title} className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-haldi-500/20 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-haldi-500/30 transition-colors duration-200">
                {p.icon}
              </div>
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-haldi-300 mb-2">
                {p.title}
              </h3>
              <p className="text-xs text-cream/60 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
