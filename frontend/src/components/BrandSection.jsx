import { Link } from "react-router-dom";

function BrandSection({ brands = [] }) {
  if (!brands.length) {
    return null;
  }

  return (
    <section className="page-section">
      <div className="section-subtle p-6 sm:p-7 lg:p-8">
        <div className="mb-8">
          <p className="eyebrow">Brands</p>
          <h2 className="section-heading mt-2">Shop by Brand</h2>
          <p className="muted-copy mt-2 max-w-2xl text-sm">
            A brand browsing strip styled like a commerce discovery area, with balanced cards and stronger separation from the background.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {brands.map((brand, index) => (
            <Link
              key={brand}
              to={`/products?brand=${encodeURIComponent(brand)}`}
              className="surface-card surface-card-hover group flex min-h-[160px] items-center justify-center border-[#dfe6ef] bg-white/95 p-6 text-center"
            >
              <div className="w-full">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#e3e9f1] bg-[#f8fafc] text-sm font-semibold text-[#111827] shadow-[0_8px_18px_rgba(15,23,42,0.05)]">
                  {brand.slice(0, 2).toUpperCase()}
                </div>
                <p className="eyebrow mt-5">Brand {index + 1}</p>
                <h3 className="mt-3 text-base font-semibold text-[#111827]">
                  {brand}
                </h3>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#7b8695]">
                  Browse Collection
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandSection;
