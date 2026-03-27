import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import BrandSection from "../components/BrandSection";
import CategorySection from "../components/CategorySection";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageState from "../components/PageState";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import TrustSection from "../components/TrustSection";
import { getAllCategoriesAsync } from "../services/categoryService";
import { getAllProductsAsync } from "../services/productService";

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [safeCategories, setSafeCategories] = useState([]);
  const [safeProducts, setSafeProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const selectedCategory = searchParams.get("category") || "all";

  const filteredHomeProducts = useMemo(() => {
    if (selectedCategory === "all") {
      return safeProducts;
    }

    return safeProducts.filter((product) => product?.category === selectedCategory);
  }, [safeProducts, selectedCategory]);

  const filteredHomeCategories = useMemo(() => {
    if (selectedCategory === "all") {
      return safeCategories;
    }

    return safeCategories.filter((category) => category.slug === selectedCategory);
  }, [safeCategories, selectedCategory]);

  const featuredProducts = filteredHomeProducts.slice(0, 4);
  const recommendedProducts = filteredHomeProducts.slice(4, 8);
  const featuredBrands = Array.from(
    new Set(
      filteredHomeProducts
        .map((product) => product?.brand)
        .filter((brand) => typeof brand === "string" && brand.trim() !== "")
    )
  ).slice(0, 6);

  const selectedCategoryLabel =
    safeCategories.find((category) => category.slug === selectedCategory)?.name ||
    "All Categories";

  const trustHighlights = [
    {
      icon: "01",
      title: "Quality Products",
      description:
        "Browse practical electrical products from trusted categories and recognizable brands.",
    },
    {
      icon: "02",
      title: "Support",
      description:
        "Keep enquiries, product discovery, and account flow close together in one clean commerce layout.",
    },
    {
      icon: "03",
      title: "Delivery",
      description:
        "The storefront leaves clear space for delivery messaging and buying reassurance.",
    },
    {
      icon: "04",
      title: "Secure Purchase",
      description:
        "Cart, saved products, and enquiry actions are visible without making the page feel crowded.",
    },
  ];

  const handleClearHomeCategory = () => {
    setSearchParams({});
  };

  useEffect(() => {
    let isMounted = true;

    const loadHomePageData = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const [categoriesData, productsData] = await Promise.all([
          getAllCategoriesAsync(),
          getAllProductsAsync(),
        ]);

        if (!isMounted) {
          return;
        }

        setSafeCategories(Array.isArray(categoriesData) ? categoriesData : []);
        setSafeProducts(Array.isArray(productsData) ? productsData : []);
      } catch {
        if (!isMounted) {
          return;
        }

        setSafeCategories([]);
        setSafeProducts([]);
        setErrorMessage("We couldn't load the storefront right now. Please try again.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadHomePageData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f3f5f9]">
      <Navbar />

      <main>
        {isLoading ? (
          <section className="page-section">
            <PageState
              eyebrow="Loading"
              title="Loading storefront..."
              message="Please wait while we prepare categories, brands, and homepage products."
            />
          </section>
        ) : errorMessage ? (
          <section className="page-section">
            <PageState
              eyebrow="Error"
              title="Something went wrong"
              message={errorMessage}
              tone="error"
              actionLabel="Browse Products Instead"
              actionTo="/products"
              actionVariant="secondary"
            />
          </section>
        ) : (
          <>
            <section className="page-section pb-0 pt-6 md:pt-8">
              <div className="hero-panel rounded-[34px] border border-[#dbe4ee] px-6 py-10 shadow-[0_24px_54px_rgba(15,23,42,0.08)] sm:px-8 lg:px-12 lg:py-14">
                <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                  <div className="max-w-3xl">
                    <p className="eyebrow">Electrical Marketplace</p>
                    <h1 className="page-heading mt-4 max-w-2xl">
                      {selectedCategory === "all"
                        ? "Find electrical products, browse top categories, and move through the catalog like Eleczo."
                        : `Explore ${selectedCategoryLabel} directly from the homepage.`}
                    </h1>
                    <p className="muted-copy mt-5 max-w-2xl sm:text-[16px]">
                      {selectedCategory === "all"
                        ? "The homepage now uses clearer section contrast, stronger spacing, and more retail-style product discovery blocks."
                        : `Home sections and product cards are now filtered for ${selectedCategoryLabel.toLowerCase()} without leaving the homepage.`}
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <Link to="/products" className="primary-button px-6">
                        Shop Products
                      </Link>
                      {selectedCategory === "all" ? (
                        <Link
                          to="/products?category=meters"
                          className="secondary-button px-6"
                        >
                          Browse Meters
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={handleClearHomeCategory}
                          className="secondary-button px-6"
                        >
                          Shop All
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="soft-inset-card p-5 sm:col-span-2">
                      <p className="eyebrow">Catalog Coverage</p>
                      <div className="mt-4 flex items-end justify-between gap-4">
                        <div>
                          <p className="text-[34px] font-semibold tracking-[-0.05em] text-[#111827]">
                            {filteredHomeProducts.length}+
                          </p>
                          <p className="mt-1 text-sm text-[#667085]">
                            {selectedCategory === "all"
                              ? "products ready for browsing"
                              : `${selectedCategoryLabel.toLowerCase()} products highlighted`}
                          </p>
                        </div>
                        <div className="chip">
                          {selectedCategory === "all" ? "Updated Layout" : selectedCategoryLabel}
                        </div>
                      </div>
                    </div>

                    <div className="soft-inset-card pastel-blue-surface p-5">
                      <p className="eyebrow">Categories</p>
                      <p className="mt-3 text-[28px] font-semibold tracking-[-0.05em] text-[#111827]">
                        {filteredHomeCategories.length}
                      </p>
                      <p className="mt-2 text-sm text-[#5f6b7a]">
                        {selectedCategory === "all"
                          ? "structured entry points"
                          : "category currently selected"}
                      </p>
                    </div>

                    <div className="soft-inset-card pastel-green-surface p-5">
                      <p className="eyebrow">Brands</p>
                      <p className="mt-3 text-[28px] font-semibold tracking-[-0.05em] text-[#111827]">
                        {featuredBrands.length}
                      </p>
                      <p className="mt-2 text-sm text-[#5f6b7a]">
                        discoverable collections
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <SearchBar
              title="Search and discover"
              description="A stronger search block near the top of the homepage keeps the storefront feeling like a real ecommerce entry point."
              submitLabel="Search Catalog"
            />

            <CategorySection categories={filteredHomeCategories} />

            {featuredBrands.length > 0 ? <BrandSection brands={featuredBrands} /> : null}

            {filteredHomeProducts.length === 0 ? (
              <section className="page-section">
                <PageState
                  eyebrow="Empty State"
                  title="No homepage products found"
                  message={`There are no products to show for ${selectedCategoryLabel.toLowerCase()} right now.`}
                  actionLabel="Shop All"
                  onAction={handleClearHomeCategory}
                  actionVariant="secondary"
                />
              </section>
            ) : null}

            {featuredProducts.length > 0 ? (
              <section className="page-section">
                <div className="section-panel p-6 sm:p-7 lg:p-8">
                  <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="eyebrow">Showcase</p>
                      <h2 className="section-heading mt-2">
                        {selectedCategory === "all"
                          ? "Featured Products"
                          : `Featured ${selectedCategoryLabel}`}
                      </h2>
                      <p className="muted-copy mt-2 text-sm">
                        A polished product block with stronger card separation and cleaner scanning rhythm.
                      </p>
                    </div>

                    <Link to="/products" className="text-link">
                      View All Products
                    </Link>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {featuredProducts.map((product) => (
                      <ProductCard key={product.slug} product={product} />
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            {recommendedProducts.length > 0 ? (
              <section className="page-section">
                <div className="section-subtle p-6 sm:p-7 lg:p-8">
                  <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="eyebrow">Showcase</p>
                      <h2 className="section-heading mt-2">
                        {selectedCategory === "all"
                          ? "Recommended Products"
                          : `More in ${selectedCategoryLabel}`}
                      </h2>
                      <p className="muted-copy mt-2 text-sm">
                        A second retail-style section adds depth without making the homepage feel heavy.
                      </p>
                    </div>

                    <Link to="/products" className="text-link">
                      Browse Catalog
                    </Link>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {recommendedProducts.map((product) => (
                      <ProductCard
                        key={product.slug}
                        product={product}
                        badge="Recommended"
                      />
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            <TrustSection items={trustHighlights} />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
