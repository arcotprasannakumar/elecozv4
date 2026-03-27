function TrustSection({ items = [] }) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="page-section pb-16">
      <div className="section-panel overflow-hidden p-6 sm:p-7 lg:p-8">
        <div className="mb-8 max-w-2xl">
          <p className="eyebrow">Services</p>
          <h2 className="section-heading mt-2">Why customers choose Eleczo</h2>
          <p className="muted-copy mt-2 text-sm">
            A supporting service block with cleaner spacing, more balanced cards, and enough contrast to close the homepage strongly.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 lg:gap-5">
          {items.map((item, index) => (
            <div
              key={item.title}
              className={`rounded-[26px] border p-6 shadow-[0_12px_28px_rgba(15,23,42,0.05)] ${
                index % 4 === 0
                  ? "pastel-blue-surface"
                  : index % 4 === 1
                    ? "pastel-green-surface"
                    : index % 4 === 2
                      ? "pastel-lavender-surface"
                      : "border-[#e1e7ef] bg-[#f8fafc]"
              }`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/85 text-sm font-semibold text-[#111827] shadow-[0_10px_24px_rgba(15,23,42,0.05)]">
                {item.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#111827]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#5f6b7a]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
