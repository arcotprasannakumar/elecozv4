import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageState from "../components/PageState";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useEnquiry } from "../context/EnquiryContext";
import { useWishlist } from "../context/WishlistContext";
import {
  getProductBySlugAsync,
  getProductsByCategoryAsync,
} from "../services/productService";
import {
  PRODUCT_PLACEHOLDER_IMAGE,
  getProductImage,
  handleProductImageError,
} from "../utils/imageUtils";

function ProductDetailPage() {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlistItem } = useWishlist();
  const { addToEnquiry } = useEnquiry();
  const navigate = useNavigate();
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadProductPageData = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const productData = await getProductBySlugAsync(slug);

        if (!isMounted) {
          return;
        }

        if (!productData) {
          setProduct(null);
          setRelatedProducts([]);
          return;
        }

        const relatedProductsData = await getProductsByCategoryAsync(
          productData.category
        );

        if (!isMounted) {
          return;
        }

        setProduct(productData);
        setRelatedProducts(
          (Array.isArray(relatedProductsData) ? relatedProductsData : [])
            .filter((item) => item?.slug !== productData.slug)
            .slice(0, 3)
        );
      } catch {
        if (!isMounted) {
          return;
        }

        setProduct(null);
        setRelatedProducts([]);
        setErrorMessage("We couldn't load this product right now. Please try again.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadProductPageData();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  useEffect(() => {
    setImageFailed(false);
  }, [product?.id, product?.slug, product?.image]);

  const productName = product?.name || "Unnamed Product";
  const productBrand = product?.brand || "Unknown Brand";
  const productCategory = product?.category || "uncategorized";
  const productPrice = product?.price ?? null;
  const productDescription =
    product?.description ||
    "Product details are currently unavailable. Please contact support for more information.";
  const productImage = getProductImage(product?.image);
  const useFallbackImage =
    imageFailed || productImage === PRODUCT_PLACEHOLDER_IMAGE;
  const savedToWishlist = product?.id ? isInWishlist(product.id) : false;

  const getAvailability = (stockValue) => {
    if (typeof stockValue === "number") {
      if (stockValue > 0) {
        return {
          label: "In stock",
          tone: "border-green-200 bg-green-50 text-green-700",
        };
      }

      return {
        label: "Out of stock",
        tone: "border-red-200 bg-red-50 text-red-700",
      };
    }

    if (typeof stockValue === "string" && stockValue.trim() !== "") {
      const normalized = stockValue.toLowerCase();

      if (normalized.includes("out")) {
        return {
          label: "Out of stock",
          tone: "border-red-200 bg-red-50 text-red-700",
        };
      }

      if (
        normalized.includes("in") ||
        normalized.includes("limited") ||
        normalized.includes("available")
      ) {
        return {
          label: "In stock",
          tone: "border-green-200 bg-green-50 text-green-700",
        };
      }
    }

    return {
      label: "Availability: Contact for stock",
      tone: "border-gray-200 bg-gray-50 text-gray-700",
    };
  };

  const availability = getAvailability(product?.stock);
  const detailItems = [
    { label: "Brand", value: productBrand },
    { label: "Category", value: productCategory },
    { label: "Availability", value: availability.label },
    {
      label: "Price",
      value: productPrice !== null ? `₹${productPrice}` : "Price on request",
    },
  ];
  const assuranceItems = [
    {
      title: "Trusted Quality",
      description:
        "Selected to keep product information clear, dependable, and ready for real catalog growth.",
    },
    {
      title: "Fast Delivery",
      description:
        "Delivery and order support can plug into this flow later without changing the page structure.",
    },
    {
      title: "Secure Checkout",
      description:
        "Cart and checkout foundations are already prepared for safer future commerce expansion.",
    },
  ];

  const handleDetailImageError = (event) => {
    setImageFailed(true);
    handleProductImageError(event);
  };

  const handleAddToEnquiry = () => {
    addToEnquiry(product);
    navigate("/enquiry");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f3f5f9]">
        <Navbar />

        <main className="app-shell flex flex-1 items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <PageState
              eyebrow="Loading"
              title="Loading product..."
              message="Please wait while we prepare the product details."
            />
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f3f5f9]">
        <Navbar />

        <main className="app-shell flex flex-1 items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <PageState
              eyebrow="Error"
              title="Something went wrong"
              message={errorMessage}
              tone="error"
            />
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f3f5f9]">
        <Navbar />

        <main className="app-shell flex flex-1 items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <PageState
              eyebrow="Empty State"
              title="Product not found"
              message="The product you are looking for does not exist or may have been removed."
              actionLabel="Back to Products"
              actionTo="/products"
            />
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f5f9]">
      <Navbar />

      <main className="page-main">
        <div className="mb-6">
          <Link to="/products" className="secondary-button px-5 py-3">
            ← Back to Products
          </Link>
        </div>

        <div className="section-panel mb-8 p-6 sm:p-7 lg:p-8">
          <div className="page-header !mb-0">
            <p className="eyebrow">Product Details</p>
            <h1 className="page-heading">{productName}</h1>
            <p className="muted-copy max-w-3xl">
              A cleaner ecommerce-style detail page with stronger image framing, clearer product hierarchy, and more prominent enquiry actions.
            </p>
          </div>
        </div>

        <div className="section-panel overflow-hidden p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
            <div className="space-y-5">
              <div className="section-subtle p-4 sm:p-5">
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="chip border-[#cfe2fb] bg-[#eef6ff] text-[#0071e3]">
                    Product View
                  </span>
                  <span className="text-sm text-[#667085]">Catalog-ready preview</span>
                </div>

                <div className="flex min-h-[300px] items-center justify-center rounded-[28px] border border-[#e4eaf1] bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.05)] sm:min-h-[380px] lg:min-h-[520px]">
                  <div className="flex w-full flex-col items-center justify-center gap-3">
                    <img
                      src={productImage}
                      alt={productName}
                      onError={handleDetailImageError}
                      className={`w-full object-contain ${
                        useFallbackImage ? "max-h-[180px] opacity-90" : "max-h-[480px]"
                      }`}
                    />
                    {useFallbackImage ? (
                      <div className="rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7b8695]">
                        Image coming soon
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="pastel-blue-surface rounded-[24px] border p-5">
                  <p className="eyebrow">Product Highlights</p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#5f6b7a]">
                    <li>Clear product identity for faster evaluation.</li>
                    <li>Safe stock and pricing display for catalog browsing.</li>
                    <li>Built to support future commerce and backend flows.</li>
                  </ul>
                </div>

                <div className="pastel-lavender-surface rounded-[24px] border p-5">
                  <p className="eyebrow">Buying Support</p>
                  <div className="mt-3 space-y-3 text-sm leading-6 text-[#5f6b7a]">
                    <p>Fast product discovery with visible cart, wishlist, and enquiry actions.</p>
                    <p>Shipping estimates and richer purchase details can expand here later.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">{productBrand}</span>
                <span className="chip capitalize">{productCategory}</span>
              </div>

              <h2 className="mt-4 text-[34px] font-semibold tracking-[-0.05em] text-[#111827] sm:text-[42px]">
                {productName}
              </h2>

              <p className="mt-4 text-lg font-medium text-[#667085]">
                {productBrand} • <span className="capitalize">{productCategory}</span>
              </p>

              <p className="mt-5 text-[36px] font-semibold tracking-[-0.05em] text-[#0071e3]">
                {productPrice !== null ? `₹${productPrice}` : "Price on request"}
              </p>

              <div className={`status-chip mt-4 w-fit ${availability.tone}`}>
                {availability.label}
              </div>

              <div className="section-subtle mt-6 p-5">
                <p className="eyebrow">Overview</p>
                <p className="muted-copy mt-3">{productDescription}</p>
              </div>

              <div className="surface-card mt-6 border-[#dce4ed] p-5 sm:p-6">
                <p className="eyebrow">Enquiry and Actions</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#111827]">
                  Ready to move forward?
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#667085]">
                  Add this product to your cart, save it, or send it into the enquiry flow with one click.
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="primary-button w-full"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={handleAddToEnquiry}
                    className="secondary-button w-full border-[#cfe2fb] bg-[#f7fbff] text-[#0071e3] hover:bg-[#eef6ff]"
                  >
                    Add to Enquiry
                  </button>
                  <Link to="/cart" className="secondary-button w-full">
                    View Cart
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlistItem(product)}
                    className={`inline-flex min-h-[48px] items-center justify-center rounded-2xl border px-5 py-3 text-sm font-semibold transition ${
                      savedToWishlist
                        ? "border-[#b9d9fb] bg-[#eef6ff] text-[#0071e3]"
                        : "border-[#d8dee7] bg-white text-[#162033] hover:bg-[#f8fafc]"
                    }`}
                  >
                    {savedToWishlist ? "Remove from Wishlist" : "Save to Wishlist"}
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-3">
                {assuranceItems.map((item, index) => (
                  <div
                    key={item.title}
                    className={`rounded-[24px] border p-5 ${
                      index === 0
                        ? "pastel-green-surface"
                        : index === 1
                          ? "pastel-blue-surface"
                          : "pastel-lavender-surface"
                    }`}
                  >
                    <h3 className="text-lg font-semibold text-[#111827]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#5f6b7a]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="section-subtle mt-6 p-5 sm:p-6">
                <div className="mb-4">
                  <p className="eyebrow">Product Details</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#111827]">
                    Specification Summary
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {detailItems.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[22px] border border-[#e0e6ef] bg-white p-4 shadow-[0_8px_18px_rgba(15,23,42,0.04)]"
                    >
                      <p className="eyebrow">{item.label}</p>
                      <p className="mt-2 text-sm font-medium capitalize text-[#111827]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-[22px] border border-[#e0e6ef] bg-white p-4 shadow-[0_8px_18px_rgba(15,23,42,0.04)]">
                  <p className="eyebrow">Description</p>
                  <p className="mt-2 text-sm leading-7 text-[#5f6b7a]">
                    {productDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-12">
            <div className="section-panel p-6 sm:p-7 lg:p-8">
              <div className="mb-8">
                <p className="eyebrow">More to Explore</p>
                <h2 className="section-heading mt-2">Related Products</h2>
                <p className="muted-copy mt-2 text-sm">
                  Explore a few more products from the same category in the current catalog.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard
                    key={relatedProduct.slug || relatedProduct.id}
                    product={relatedProduct}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetailPage;
