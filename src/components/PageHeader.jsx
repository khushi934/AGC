export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="bg-[#0f2444] text-white py-12 sm:py-16 border-b border-slate-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {eyebrow && (
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-400 block mb-2">
            {eyebrow}
          </span>
        )}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
