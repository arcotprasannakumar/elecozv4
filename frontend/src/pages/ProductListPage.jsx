import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageState from "../components/PageState";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import ShopSidebar from "../components/ShopSidebar";
import { getAllCategoriesAsync } from "../services/categoryService";
import { getAllProductsAsync } from "../services/productService";

function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [safeCategories, setSafeCategories] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [sortOption, setSortOption] = useState("featured");

  const selectedCategory = searchParams.get("category") || "all";
  const selectedBrand = searchParams.get("brand") || "all";
  const searchTerm = searchParams.get("search") || "";

  const availableBrands = useMemo(
    () =>
      Array.from(
        new Set(
          allProducts
            .map((product) => product?.brand)
            .filter((brand) => typeof brand === "string" && brand.trim() !== "")
        )
      ).sort((firstBrand, secondBrand) => firstBrand.localeCompare(secondBrand)),
    [allProducts]
  );

  const selectedCategoryLabel =
    safeCategories.find((category) => category.slug === selectedCategory)?.name ||
    "All Categories";
  const selectedBrandLabel = selectedBrand === "all" ? "All Brands" : selectedBrand;

  const updateParams = ({ category, brand, search }) => {
    const nextParams = new URLSearchParams();

    if (category && category !== "all") {
      nextParams.set("category", category);
    }

    if (brand && brand !== "all") {
      nextParams.set("brand", brand);
    }

    if (search && search.trim() !== "") {
      nextParams.set("search", search.trim());
    }

    setSearchParams(nextParams);
  };

  const handleCategoryChange = (categorySlug) => {
    updateParams({
      category: categorySlug,
      brand: selectedBrand,
      search: searchTerm,
    });
  };

  const handleBrandChange = (brandName) => {
    updateParams({
      category: selectedCategory,
      brand: brandName,
      search: searchTerm,
    });
  };

  const handleSearchChange = (event) => {
    updateParams({
      category: selectedCategory,
      brand: selectedBrand,
      search: event.target.value,
    });
  };

  const handleClearFilters = () => {
    setSearchParams({});
  };

  useEffect(() => {
    let isMounted = true;

    const loadProductsPageData = async () => {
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
        setAllProducts(Array.isArray(productsData) ? productsData : []);
      } catch {
        if (!isMounted) {
          return;
        }

        setSafeCategories([]);
        setAllProducts([]);
        setErrorMessage("We couldn't load products right now. Please try again.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadProductsPageData();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return allProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product?.category === selectedCategory;
      const matchesBrand =
        selectedBrand === "all" || product?.brand === selectedBrand;
      const matchesSearch =
        normalizedSearch === "" ||
        product?.name?.toLowerCase().includes(normalizedSearch) ||
        product?.brand?.toLowerCase().includes(normalizedSearch) ||
        product?.category?.toLowerCase().includes(normalizedSearch) ||
        product?.description?.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesBrand && matchesSearch;
    });
  }, [allProducts, searchTerm, selectedBrand, selectedCategory]);

  const sortedProducts = useMemo(() => {
    const productsToSort = [...filteredProducts];

    if (sortOption === "price-low-high") {
      return productsToSort.sort((a, b) => {
        const priceA = typeof a?.price === "number" ? a.price : Number.MAX_SAFE_INTEGER;
        const priceB = typeof b?.price === "number" ? b.price : Number.MAX_SAFE_INTEGER;
        return priceA - priceB;
      });
    }

    if (sortOption === "price-high-low") {
      return productsToSort.sort((a, b) => {
        const priceA = typeof a?.price === "number" ? a.price : -1;
        const priceB = typeof b?.price === "number" ? b.price : -1;
        return priceB - priceA;
      });
    }

    return productsToSort;
  }, [filteredProducts, sortOption]);

  const pageTitle = (() => {
    if (searchTerm && selectedBrand !== "all" && selectedCategory !== "all") {
      return `${selectedBrand} ${selectedCategoryLabel} results`;
    }

    if (searchTerm && selectedBrand !== "all") {
      return `${selectedBrand} search results`;
    }

    if (searchTerm && selectedCategory !== "all") {
      return `${selectedCategoryLabel} search results`;
    }

    if (selectedBrand !== "all" && selectedCategory !== "all") {
      return `${selectedBrand} ${selectedCategoryLabel}`;
    }

    if (selectedBrand !== "all") {
      return `${selectedBrand} products`;
    }

    if (selectedCategory !== "all") {
      return `${selectedCategoryLabel}`;
    }

    if (searchTerm) {
      return `Search results for "${searchTerm}"`;
    }

    return "All Products";
  })();

  const pageDescription = searchTerm
    ? "Showing products that match your current search and selected filters."
    : "Browse products with category and brand filters in a cleaner catalog layout.";
  const resultSummary = isLoading
    ? "Updating catalog..."
    : `${sortedProducts.length} matching ${sortedProducts.length === 1 ? "item" : "items"}`;

  return (
    <div className="min-h-screen bg-[#f3f5f9]">
      <Navbar showSearch searchTerm={searchTerm} />

      <main className="page-main">
        <div className="section-panel mb-8 p-6 sm:p-7 lg:p-8">
          <div className="page-header mb-0">
            <p className="eyebrow">Catalog</p>
            <h1 className="page-heading">{pageTitle}</h1>
            <p className="muted-copy mt-2 max-w-3xl">{pageDescription}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="chip">
                {isLoading ? "Loading products" : `${sortedProducts.length} Products`}
              </div>
              <div className="chip">{selectedCategoryLabel}</div>
              <div className="chip">{selectedBrandLabel}</div>
              {searchTerm ? (
                <div className="chip normal-case tracking-normal">
                  Search: {searchTerm}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
          <ShopSidebar
            categories={safeCategories}
            brands={availableBrands}
            selectedCategory={selectedCategory}
            selectedBrand={selectedBrand}
            onSelectCategory={handleCategoryChange}
            onSelectBrand={handleBrandChange}
          />

          <div>
            <div className="mb-6">
              <SearchBar
                compact
                value={searchTerm}
                onChange={handleSearchChange}
                onSubmit={(value) =>
                  updateParams({
                    category: selectedCategory,
                    brand: selectedBrand,
                    search: value,
                  })
                }
                title="Search products"
                description="Search by product name, brand, category, or description while keeping your active filters."
                submitLabel="Apply Search"
              />
            </div>

            <div className="section-panel mb-6 p-5 sm:p-6">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
                <div className="flex-1">
                  <p className="eyebrow">Sorting</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#111827]">
                    Product Grid
                  </h2>
                  <p className="mt-2 text-sm text-[#667085]">
                    Move from filters on the left into matching products on the right with cleaner catalog spacing.
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#111827]">
                    {resultSummary}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-[210px] xl:min-w-[210px]">
                  <select
                    value={sortOption}
                    onChange={(event) => setSortOption(event.target.value)}
                    className="input-field"
                    disabled={isLoading}
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {(searchTerm || selectedCategory !== "all" || selectedBrand !== "all") && (
                <div className="mt-5 flex flex-col gap-3 border-t border-[#e8edf3] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-[#667085]">
                    Active filters are shaping the current catalog results.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="secondary-button w-full sm:w-auto sm:shrink-0"
                    disabled={isLoading}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>

            {isLoading ? (
              <PageState
                eyebrow="Loading"
                title="Loading products..."
                message="Please wait while we prepare the catalog."
              />
            ) : errorMessage ? (
              <PageState
                eyebrow="Error"
                title="Something went wrong"
                message={errorMessage}
                tone="error"
              />
            ) : sortedProducts.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {sortedProducts.map((product, index) => (
                  <ProductCard
                    key={product.slug}
                    product={product}
                    badge={index === 0 ? "Popular" : undefined}
                  />
                ))}
              </div>
            ) : (
              <PageState
                eyebrow="Empty State"
                title="No matching products found"
                message="Try changing the search term, category, or brand filter."
                actionLabel="Reset Filters"
                onAction={handleClearFilters}
                actionVariant="secondary"
              />
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProductListPage;
