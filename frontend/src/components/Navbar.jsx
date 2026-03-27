import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEnquiry } from "../context/EnquiryContext";
import { useWishlist } from "../context/WishlistContext";
import SearchBar from "./SearchBar";

const categoryLinks = [
  {
    label: "Low Voltage Switchgears",
    category: "breakers",
  },
  {
    label: "Control Gear & Signalling Devices",
    category: "breakers",
  },
  {
    label: "Switches and Sockets",
    category: "switches",
  },
  {
    label: "Wires & Cables",
    category: "cables",
  },
  {
    label: "Industrial Automation",
    category: "meters",
  },
  {
    label: "Meters",
    category: "meters",
  },
];

function Navbar({ searchTerm = "" }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { enquiryCount } = useEnquiry();

  const currentParams = new URLSearchParams(location.search);
  const selectedCategory = currentParams.get("category") || "all";
  const isHomePage = location.pathname === "/";
  const isProductListPage = location.pathname === "/products";

  const buildSearch = (nextCategory, baseParams = currentParams) => {
    const nextParams = new URLSearchParams(baseParams);

    if (nextCategory && nextCategory !== "all") {
      nextParams.set("category", nextCategory);
    } else {
      nextParams.delete("category");
    }

    const nextSearch = nextParams.toString();
    return nextSearch ? `?${nextSearch}` : "";
  };

  const handleCategoryNavigate = (category) => {
    if (isHomePage || isProductListPage) {
      navigate({
        pathname: location.pathname,
        search: buildSearch(category),
      });
      return;
    }

    navigate({
      pathname: "/products",
      search: category && category !== "all" ? `?category=${category}` : "",
    });
  };

  const handleShopAll = () => {
    if (isHomePage) {
      navigate({
        pathname: "/",
        search: "",
      });
      return;
    }

    if (isProductListPage) {
      navigate({
        pathname: "/products",
        search: "",
      });
      return;
    }

    navigate("/products");
  };

  const renderCount = (count) => {
    if (count <= 0) {
      return null;
    }

    return (
      <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#f1f5f9] px-1.5 py-0.5 text-[11px] font-semibold text-[#334155]">
        {count}
      </span>
    );
  };

  const actionLinkClassName = ({ isActive }) =>
    `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-medium whitespace-nowrap transition ${
      isActive
        ? "border-[#d7dee8] bg-[#f8fafc] text-[#111827] shadow-[0_8px_22px_rgba(15,23,42,0.05)]"
        : "border-[#e5eaf0] bg-white/90 text-[#5b6574] hover:border-[#d9e0e8] hover:bg-[#fbfcfd] hover:text-[#111827]"
    }`;

  const isShopAllActive =
    selectedCategory === "all" && (isHomePage || isProductListPage);

  return (
    <header className=" top-0 z-30 border-b border-[#e4e9f0] bg-[#f7f9fc]/95 backdrop-blur-xl">
      <div className="app-shell py-4">
        <div className="overflow-hidden rounded-[30px] border border-[#e3e8ef] bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
          <div className="grid gap-4 px-4 py-4 sm:px-5 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-5 lg:px-6">
            <div className="flex items-center justify-between gap-4">
              <Link to="/" className="min-w-fit">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111827] text-sm font-semibold tracking-[0.18em] text-white shadow-[0_10px_24px_rgba(15,23,42,0.14)]">
                    E
                  </div>
                  <div>
                    <div className="text-2xl font-semibold tracking-[-0.06em] text-[#111827]">
                      ELECZO
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-[#8a94a3]">
                      Electrical Store
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            <div className="min-w-0">
              <div className="rounded-[28px] border border-[#edf1f5] bg-[#f8fafc] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                <SearchBar
                  compact
                  initialValue={searchTerm}
                  placeholder="Search products, brands, categories, and industrial essentials"
                  submitLabel="Search"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-end">
              <NavLink to="/login" className={actionLinkClassName}>
                Account
              </NavLink>
              <NavLink to="/cart" className={actionLinkClassName}>
                <span>Cart</span>
                {renderCount(cartCount)}
              </NavLink>
              <NavLink to="/enquiry" className={actionLinkClassName}>
                <span>Enquiry</span>
                {renderCount(enquiryCount)}
              </NavLink>
              <NavLink to="/wishlist" className={actionLinkClassName}>
                <span>Saved</span>
                {renderCount(wishlistCount)}
              </NavLink>
            </div>
          </div>

          <div className="border-t border-[#edf1f5] bg-[linear-gradient(180deg,#fcfdff_0%,#f7f9fc_100%)] px-3 py-3 sm:px-4 lg:px-6">
            <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap scrollbar-none">
              <button
                type="button"
                onClick={handleShopAll}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                  isShopAllActive
                    ? "border-[#d8e0ea] bg-white text-[#111827] shadow-[0_6px_18px_rgba(15,23,42,0.05)]"
                    : "border-[#e6ebf1] bg-white/70 text-[#475467] hover:border-[#d9e0e8] hover:bg-white hover:text-[#111827]"
                }`}
              >
                <span className="text-base leading-none">≡</span>
                <span>Shop All</span>
              </button>

              <div className="flex items-center gap-1">
                {categoryLinks.map((item) => {
                  const isActive =
                    selectedCategory !== "all" && selectedCategory === item.category;

                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleCategoryNavigate(item.category)}
                      className={`inline-flex items-center rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition ${
                        isActive
                          ? "bg-white text-[#111827] shadow-[0_6px_18px_rgba(15,23,42,0.05)]"
                          : "text-[#667085] hover:bg-white/80 hover:text-[#111827]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="ml-auto flex items-center gap-1 pl-2">
                <NavLink
                  to="/products"
                  className={({ isActive }) =>
                    `inline-flex items-center rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition ${
                      isActive
                        ? "bg-white text-[#111827] shadow-[0_6px_18px_rgba(15,23,42,0.05)]"
                        : "text-[#667085] hover:bg-white/80 hover:text-[#111827]"
                    }`
                  }
                >
                  Shop by Brands
                </NavLink>
                <button
                  type="button"
                  className="inline-flex items-center rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap text-[#667085] transition hover:bg-white/80 hover:text-[#111827]"
                >
                  More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
