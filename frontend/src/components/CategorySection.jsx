import { Link } from "react-router-dom";

function CategorySection({ categories = [] }) {
  if (!categories.length) {
    return null;
  }

  return (
    <section className="page-section">
      <div className="section-panel p-6 sm:p-7 lg:p-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Browse</p>
            <h2 className="section-heading mt-2">Shop by Category</h2>
            <p className="muted-copy mt-2 max-w-2xl text-sm">
              Category-first browsing is the center of the homepage, with clean tiles that feel easy to scan and click.
            </p>
          </div>

          <Link to="/products" className="text-link">
            View All Categories
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              to={`/products?category=${category.slug}`}
              className={`surface-card surface-card-hover group relative overflow-hidden p-6 sm:p-7 ${
                index % 4 === 0
                  ? "pastel-blue-surface"
                  : index % 4 === 1
                    ? "pastel-green-surface"
                    : index % 4 === 2
                      ? "pastel-lavender-surface"
                      : "bg-white"
              }`}
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-white/40 blur-2xl transition duration-300 group-hover:scale-110" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/70 bg-white/85 text-base font-semibold text-[#111827] shadow-[0_10px_22px_rgba(15,23,42,0.05)]">
                  0{index + 1}
                </div>
                <p className="eyebrow mt-6">Category</p>
                <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.03em] text-[#111827]">
                  {category.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5f6b7a]">
                  Explore curated {category.name.toLowerCase()} products with a straightforward retail-style entry point.
                </p>
                <div className="text-link mt-6">Explore Category</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;
