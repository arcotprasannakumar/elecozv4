import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEnquiry } from "../context/EnquiryContext";
import { useWishlist } from "../context/WishlistContext";
import {
  PRODUCT_PLACEHOLDER_IMAGE,
  getProductImage,
  handleProductImageError,
} from "../utils/imageUtils";

function ProductCard({ product, badge }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToEnquiry } = useEnquiry();
  const { isInWishlist, toggleWishlistItem } = useWishlist();
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [product?.id, product?.slug, product?.image]);

  if (!product) {
    return null;
  }

  const productSlug = product.slug || "";
  const productName = product.name || "Unnamed Product";
  const productBrand = product.brand || "Unknown Brand";
  const productCategory = product.category || "uncategorized";
  const productPrice = product.price ?? "N/A";
  const productImage = getProductImage(product.image);
  const productId = product.id;
  const savedToWishlist = productId ? isInWishlist(productId) : false;
  const productPath = productSlug ? `/product/${productSlug}` : "/products";
  const useFallbackImage =
    imageFailed || productImage === PRODUCT_PLACEHOLDER_IMAGE;
  const availabilityTone =
    typeof product?.stock === "string" && product.stock.toLowerCase().includes("out")
      ? "text-[#b42318]"
      : "text-[#5f6b7a]";

  const handleAddToEnquiry = (event) => {
    event.preventDefault();
    event.stopPropagation();
    addToEnquiry(product);
    navigate("/enquiry");
  };

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();
    addToCart(product);
  };

  const handleToggleWishlist = (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleWishlistItem(product);
  };

  const handleImageError = (event) => {
    setImageFailed(true);
    handleProductImageError(event);
  };

  return (
    <article className="surface-card surface-card-hover group flex h-full flex-col overflow-hidden border-[#dfe5ed] bg-white">
      <Link to={productPath} className="block">
        <div className="relative border-b border-[#edf1f5] bg-[linear-gradient(180deg,#ffffff_0%,#f6f8fb_100%)] p-4">
          {badge ? (
            <div className="absolute left-4 top-4 z-10 rounded-full border border-[#cfe2fb] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0071e3] shadow-[0_8px_20px_rgba(0,113,227,0.10)]">
              {badge}
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleToggleWishlist}
            className={`absolute right-4 top-4 z-10 inline-flex min-h-[38px] items-center justify-center rounded-full border px-3 text-xs font-semibold transition ${
              savedToWishlist
                ? "border-[#b9d9fb] bg-[#eef6ff] text-[#0071e3]"
                : "border-[#dce3ec] bg-white text-[#5f6b7a] hover:border-[#c8d3df] hover:text-[#111827]"
            }`}
          >
            {savedToWishlist ? "Saved" : "Save"}
          </button>

          <div className="flex min-h-[220px] items-center justify-center rounded-[24px] border border-[#e7edf4] bg-white p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
            <div className="flex w-full flex-col items-center justify-center gap-3">
              <img
                src={productImage}
                alt={productName}
                onError={handleImageError}
                className={`w-full transition duration-500 group-hover:scale-[1.04] ${
                  useFallbackImage
                    ? "max-h-[120px] object-contain opacity-90"
                    : "max-h-[180px] object-contain"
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
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip bg-[#f8fafc]">{productBrand}</span>
          <span className="chip capitalize bg-[#f8fafc]">{productCategory}</span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className={`text-xs font-semibold uppercase tracking-[0.16em] ${availabilityTone}`}>
            {product?.stock || "Availability on request"}
          </span>
          <span className="text-xs font-medium text-[#98a2b3]">Product View</span>
        </div>

        <h3 className="mt-3 min-h-[56px] line-clamp-2 text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
          {productName}
        </h3>

        <p className="mt-2 min-h-[20px] text-sm text-[#667085] capitalize">
          {productBrand} in {productCategory}
        </p>

        <p className="mt-3 min-h-[48px] line-clamp-2 text-sm leading-6 text-[#5f6b7a]">
          {product?.description || "Product details are available on the detail page."}
        </p>

        <div className="mt-auto border-t border-[#edf1f5] pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[24px] font-semibold tracking-[-0.04em] text-[#111827]">
              {productPrice === "N/A" ? productPrice : `₹${productPrice}`}
            </span>

            <Link to={productPath} className="text-link">
              View Details
            </Link>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="primary-button w-full"
            >
              Add to Cart
            </button>

            <button
              type="button"
              onClick={handleAddToEnquiry}
              className="secondary-button w-full border-[#cfe2fb] bg-[#f7fbff] text-[#0071e3] hover:bg-[#eef6ff]"
            >
              Add Enquiry
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
