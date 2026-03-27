import { Link } from "react-router-dom";

function Footer() {
  const footerColumns = [
    {
      title: "Shop",
      links: [
        { label: "All Products", to: "/products" },
        { label: "Cart", to: "/cart" },
        { label: "Wishlist", to: "/wishlist" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Login", to: "/login" },
        { label: "Register", to: "/register" },
        { label: "My Enquiries", to: "/my-enquiries" },
      ],
    },
    {
      title: "Categories",
      links: [
        { label: "Meters", to: "/products?category=meters" },
        { label: "Breakers", to: "/products?category=breakers" },
        { label: "Switches", to: "/products?category=switches" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Enquiry", to: "/enquiry" },
        { label: "Contact Flow", to: "/my-enquiries" },
        { label: "Product Help", to: "/products" },
      ],
    },
  ];

  return (
    <footer className="mt-16 border-t border-[#dde5ef] bg-[linear-gradient(180deg,rgba(248,250,252,0.4)_0%,rgba(233,239,247,0.8)_100%)]">
      <div className="app-shell py-12">
        <div className="section-panel overflow-hidden border-[#d9e1eb] bg-white/95 p-6 sm:p-8 lg:p-10">
          <div className="grid gap-10 border-b border-[#e7edf4] pb-10 lg:grid-cols-[1.1fr_1fr]">
            <div className="max-w-lg">
              <p className="eyebrow">Eleczo</p>
              <h3 className="mt-3 text-[32px] font-semibold tracking-[-0.05em] text-[#111827]">
                Commerce-ready sourcing for electrical products, brands, and enquiries.
              </h3>
              <p className="muted-copy mt-4">
                The footer now closes the storefront with clearer structure, better spacing, and stronger retail-style surface contrast.
              </p>
              <div className="mt-6 inline-flex items-center rounded-full border border-[#cfe2fb] bg-[#eef6ff] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0071e3]">
                Built for catalog browsing
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#6b7280]">
                    {column.title}
                  </h4>
                  <ul className="space-y-3 text-sm text-[#5f6b7a]">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="transition duration-200 hover:text-[#111827]"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-6 text-sm text-[#7b8695] md:flex-row md:items-center md:justify-between">
            <p>© 2026 Eleczo Clone</p>
            <p>Phase 3 visual styling aligned for a cleaner Eleczo-like storefront feel.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
