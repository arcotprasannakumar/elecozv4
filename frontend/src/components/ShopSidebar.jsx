function ShopSidebar({
  categories = [],
  brands = [],
  selectedCategory = "all",
  selectedBrand = "all",
  onSelectCategory,
  onSelectBrand,
}) {
  return (
    <aside className="section-panel h-fit p-5 sm:p-6 lg:sticky lg:top-28">
      <div className="border-b border-[#e8edf3] pb-5">
        <p className="eyebrow">Browse</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#111827]">
          Filters
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#667085]">
          Narrow the catalog with simple category and brand selections.
        </p>
      </div>

      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#6b7280]">
            Categories
          </p>
          <span className="text-xs font-medium text-[#98a2b3]">
            {categories.length + 1} options
          </span>
        </div>

        <div className="grid gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory?.("all")}
            className={`min-h-[48px] w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
              selectedCategory === "all"
                ? "border-[#0f172a] bg-[#0f172a] text-white shadow-[0_10px_24px_rgba(15,23,42,0.14)]"
                : "border-[#e2e8f0] bg-[#f8fafc] text-[#162033] hover:bg-white"
            }`}
          >
            <span className="block">All Products</span>
            <span className={`mt-1 block text-xs ${selectedCategory === "all" ? "text-white/75" : "text-[#7b8695]"}`}>
              Explore the full catalog
            </span>
          </button>

          {categories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => onSelectCategory?.(category.slug)}
              className={`min-h-[48px] w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                selectedCategory === category.slug
                  ? "border-[#0071e3] bg-[#eef6ff] text-[#0071e3]"
                  : "border-[#e2e8f0] bg-white text-[#162033] hover:bg-[#f8fafc]"
              }`}
            >
              <span className="block">{category.name}</span>
              <span className={`mt-1 block text-xs ${selectedCategory === category.slug ? "text-[#0071e3]/70" : "text-[#7b8695]"}`}>
                View matching products
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-[24px] border border-[#e2e8f0] bg-[#f8fafc] p-4">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#6b7280]">
          Brands
        </p>

        <div className="grid gap-2">
          <button
            type="button"
            onClick={() => onSelectBrand?.("all")}
            className={`min-h-[44px] w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
              selectedBrand === "all"
                ? "border-[#0071e3] bg-[#eef6ff] text-[#0071e3]"
                : "border-[#dbe3ec] bg-white text-[#162033] hover:bg-[#fdfefe]"
            }`}
          >
            All Brands
          </button>

          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => onSelectBrand?.(brand)}
              className={`min-h-[44px] w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                selectedBrand === brand
                  ? "border-[#0071e3] bg-[#eef6ff] text-[#0071e3]"
                  : "border-[#dbe3ec] bg-white text-[#162033] hover:bg-[#fdfefe]"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      <div className="pastel-blue-surface mt-6 rounded-[24px] border p-4">
        <p className="text-sm font-semibold text-[#111827]">Catalog note</p>
        <p className="mt-2 text-sm leading-6 text-[#5f6b7a]">
          Filters stay compact on the left so the product grid remains easy to scan on the right.
        </p>
      </div>
    </aside>
  );
}

export default ShopSidebar;
